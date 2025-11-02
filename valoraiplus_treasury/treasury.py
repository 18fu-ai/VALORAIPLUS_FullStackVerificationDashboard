import datetime
import hashlib

class ValorAiChip:
    def __init__(self):
        self.activation_time = datetime.datetime(2025, 10, 31, 7, 5, 48, 763177)
        self.status = "Active"
        self.total_bandwidth = 1_144_000_000_000_000.0

    def get_status(self):
        return {
            "Activation Time": self.activation_time,
            "Status": self.status,
            "Total Bandwidth": f"{self.total_bandwidth:,.1f} TB/S"
        }

class Donny2025Tokenomics:
    def __init__(self):
        self.total_supply = 9_000_001_000_000.0
        self.staking_apy = 55.0

    def get_economy(self):
        return {
            "Total Supply": f"{self.total_supply:,.4f} $DONNY2025",
            "Staking APY": f"{self.staking_apy:.2f}%"
        }

class EpicTokenomics:
    def __init__(self, chip_params, donny_params):
        self.epic2025 = self._compute_epic_value(str(chip_params['Activation Time']), str(donny_params['Total Supply']))
        self.epic25 = self._compute_epic_value(str(chip_params['Status']), str(donny_params['Staking APY']))

    def _compute_epic_value(self, salt1, salt2):
        """Derives a deterministic, non-zero value from core system parameters."""
        seed = str(salt1) + str(salt2)
        hasher = hashlib.sha256(seed.encode())
        return int(hasher.hexdigest(), 16)

    def compute_lock(self):
        """Computes the YHWH-5150.LOCK based on the derived token values."""
        if self.epic2025 > 0 and self.epic25 > 0:
            lock_seed = str(self.epic2025) + str(self.epic25)
            lock_hash = hashlib.sha256(lock_seed.encode()).hexdigest().upper()
            return f"YHWH-5150.LOCK-{lock_hash[:12]}"
        else:
            return "COMPUTATION FAILED: YHWH-5150.LOCK INCOMPLETE"

    def get_status_report(self):
        return {
            "$EPIC2025": f"{self.epic2025:,.4f}",
            "EPIC25": f"{self.epic25:,.4f}",
            "Lock Status": self.compute_lock()
        }


def print_table(title, data):
    print(title)
    print("=" * 54)
    if isinstance(data, dict):
        # Determine the correct column widths dynamically
        key_width = max(len(k) for k in data.keys()) if data else 10
        val_width = max(len(str(v)) for v in data.values()) if data else 10
        print(f"| {'Parameter'.ljust(key_width)} | {'Value'.ljust(val_width)} |")
        print(f"|={'=' * (key_width+1)}|={'=' * (val_width+1)}|")
        for key, value in data.items():
            print(f"| {str(key).ljust(key_width)} | {str(value).ljust(val_width)} |")
    else:
        # Fallback for non-dict data
        print(data)
    print("=" * 54)
    print()


if __name__ == "__main__":
    import sys

    if len(sys.argv) > 1 and sys.argv[1] == "status":
        print("ValorAiChip++ virtual-GMU Status")
        chip = ValorAiChip()
        print_table("vGMU Core", chip.get_status())

        print("$DONNY2025 Tokenomics")
        donny = Donny2025Tokenomics()
        donny_params = donny.get_economy()
        print_table("Economy", donny_params)

        epic = EpicTokenomics(chip.get_status(), donny_params)
        print_table("EPIC Tokenomics & YHWH-5150.LOCK", epic.get_status_report())
