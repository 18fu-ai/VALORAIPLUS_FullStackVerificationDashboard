// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/AccessControl.sol";
import "@openzeppelin/contracts/utils/cryptography/MerkleProof.sol";

// ═══════════════════════════════════════════════════════════════════════════
// VALORAIPLUS NEWT SYSTEM LOADER
// ═══════════════════════════════════════════════════════════════════════════

contract GILLBTC_ANCHOR is ERC20, AccessControl {
    bytes32 public constant SAINT_PAUL_NODE = keccak256("SAINT_PAUL_NODE");
    bytes32 public constant MINTER_ROLE = keccak256("MINTER_ROLE");
    
    uint256 public constant INITIAL_SUPPLY = 1_520_418_11 * 10**18;
    
    constructor() ERC20("GILLBTC Anchor", "GILLBTC") {
        _grantRole(DEFAULT_ADMIN_ROLE, msg.sender);
        _grantRole(SAINT_PAUL_NODE, msg.sender);
        _grantRole(MINTER_ROLE, msg.sender);
        _mint(msg.sender, INITIAL_SUPPLY);
    }
    
    function mint(address to, uint256 amount) external onlyRole(MINTER_ROLE) {
        _mint(to, amount);
    }
}

contract VLPX_LUBRICANT is ERC20, AccessControl {
    bytes32 public constant SAINT_PAUL_NODE = keccak256("SAINT_PAUL_NODE");
    bytes32 public constant MINTER_ROLE = keccak256("MINTER_ROLE");
    
    uint256 public constant INITIAL_SUPPLY = 10_000_000 * 10**18;
    
    constructor() ERC20("VLPX Lubricant", "VLPX") {
        _grantRole(DEFAULT_ADMIN_ROLE, msg.sender);
        _grantRole(SAINT_PAUL_NODE, msg.sender);
        _grantRole(MINTER_ROLE, msg.sender);
        _mint(msg.sender, INITIAL_SUPPLY);
    }
    
    function mint(address to, uint256 amount) external onlyRole(MINTER_ROLE) {
        _mint(to, amount);
    }
}

interface VALORCHAIN_G_REGISTRY {
    function registerAsset(bytes32 assetId, address owner, bytes32 merkleRoot) external;
    function verifyOwnership(bytes32 assetId, address claimant, bytes32[] calldata proof) external view returns (bool);
}

contract VALORCHAIN_G_REGISTRY_IMPL is VALORCHAIN_G_REGISTRY, AccessControl {
    bytes32 public constant SAINT_PAUL_NODE = keccak256("SAINT_PAUL_NODE");
    
    struct Asset {
        address owner;
        bytes32 merkleRoot;
        uint256 timestamp;
    }
    
    mapping(bytes32 => Asset) public assets;
    
    event AssetRegistered(bytes32 indexed assetId, address indexed owner, bytes32 merkleRoot);
    
    constructor() {
        _grantRole(DEFAULT_ADMIN_ROLE, msg.sender);
        _grantRole(SAINT_PAUL_NODE, msg.sender);
    }
    
    function registerAsset(bytes32 assetId, address owner, bytes32 merkleRoot) external onlyRole(SAINT_PAUL_NODE) {
        assets[assetId] = Asset(owner, merkleRoot, block.timestamp);
        emit AssetRegistered(assetId, owner, merkleRoot);
    }
    
    function verifyOwnership(bytes32 assetId, address claimant, bytes32[] calldata proof) external view returns (bool) {
        Asset memory asset = assets[assetId];
        bytes32 leaf = keccak256(abi.encodePacked(claimant));
        return MerkleProof.verify(proof, asset.merkleRoot, leaf);
    }
}

contract NEWT_CONTROLLER is AccessControl {
    bytes32 public constant SAINT_PAUL_NODE = keccak256("SAINT_PAUL_NODE");
    
    GILLBTC_ANCHOR public gillbtc;
    VLPX_LUBRICANT public vlpx;
    VALORCHAIN_G_REGISTRY public registry;
    
    enum TrimbleTrapState { INACTIVE, ACTIVE, TRIGGERED }
    TrimbleTrapState public trimbleTrapState;
    
    event TrimbleTrapUpdated(TrimbleTrapState newState);
    event EvidenceNodeMinted(address indexed recipient, uint256 gillbtcAmount, uint256 vlpxAmount);
    
    constructor(address _gillbtc, address _vlpx, address _registry) {
        _grantRole(DEFAULT_ADMIN_ROLE, msg.sender);
        _grantRole(SAINT_PAUL_NODE, msg.sender);
        gillbtc = GILLBTC_ANCHOR(_gillbtc);
        vlpx = VLPX_LUBRICANT(_vlpx);
        registry = VALORCHAIN_G_REGISTRY(_registry);
        trimbleTrapState = TrimbleTrapState.ACTIVE;
    }
    
    function updateTrimbleTrapState(TrimbleTrapState newState) external onlyRole(SAINT_PAUL_NODE) {
        trimbleTrapState = newState;
        emit TrimbleTrapUpdated(newState);
    }
    
    function mintEvidenceNode(address recipient, uint256 gillbtcAmount, uint256 vlpxAmount) external onlyRole(SAINT_PAUL_NODE) {
        require(trimbleTrapState == TrimbleTrapState.ACTIVE, "Trimble Trap not active");
        gillbtc.mint(recipient, gillbtcAmount);
        vlpx.mint(recipient, vlpxAmount);
        emit EvidenceNodeMinted(recipient, gillbtcAmount, vlpxAmount);
    }
}

contract ValueGuard is AccessControl {
    bytes32 public constant SAINT_PAUL_NODE = keccak256("SAINT_PAUL_NODE");
    
    GILLBTC_ANCHOR public gillbtc;
    
    mapping(address => uint256) public stakedBalances;
    
    event Staked(address indexed user, uint256 amount);
    event Withdrawn(address indexed user, uint256 amount);
    
    constructor(address _gillbtc) {
        _grantRole(DEFAULT_ADMIN_ROLE, msg.sender);
        _grantRole(SAINT_PAUL_NODE, msg.sender);
        gillbtc = GILLBTC_ANCHOR(_gillbtc);
    }
    
    function stake(uint256 amount) external {
        require(gillbtc.transferFrom(msg.sender, address(this), amount), "Transfer failed");
        stakedBalances[msg.sender] += amount;
        emit Staked(msg.sender, amount);
    }
    
    function withdraw(uint256 amount) external {
        require(stakedBalances[msg.sender] >= amount, "Insufficient balance");
        stakedBalances[msg.sender] -= amount;
        require(gillbtc.transfer(msg.sender, amount), "Transfer failed");
        emit Withdrawn(msg.sender, amount);
    }
}

contract SystemLoader is AccessControl {
    bytes32 public constant SAINT_PAUL_NODE = keccak256("SAINT_PAUL_NODE");
    
    GILLBTC_ANCHOR public gillbtc;
    VLPX_LUBRICANT public vlpx;
    VALORCHAIN_G_REGISTRY_IMPL public registry;
    NEWT_CONTROLLER public controller;
    ValueGuard public vault;
    
    event SystemDeployed(address gillbtc, address vlpx, address registry, address controller, address vault);
    
    constructor() {
        _grantRole(DEFAULT_ADMIN_ROLE, msg.sender);
        _grantRole(SAINT_PAUL_NODE, msg.sender);
    }
    
    function deploySystem() external onlyRole(SAINT_PAUL_NODE) returns (address, address, address, address, address) {
        gillbtc = new GILLBTC_ANCHOR();
        vlpx = new VLPX_LUBRICANT();
        registry = new VALORCHAIN_G_REGISTRY_IMPL();
        controller = new NEWT_CONTROLLER(address(gillbtc), address(vlpx), address(registry));
        vault = new ValueGuard(address(gillbtc));
        
        gillbtc.grantRole(gillbtc.MINTER_ROLE(), address(controller));
        vlpx.grantRole(vlpx.MINTER_ROLE(), address(controller));
        
        emit SystemDeployed(address(gillbtc), address(vlpx), address(registry), address(controller), address(vault));
        
        return (address(gillbtc), address(vlpx), address(registry), address(controller), address(vault));
    }
}
