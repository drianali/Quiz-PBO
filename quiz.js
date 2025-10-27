class Karyawan {
  constructor(gaji, status) {
    this.gaji = gaji;
    this.status = status;
    this.bonus = 0;
    this.baseBonusPercentage = 0.1;
  }

  calculateSalary() {
    if (this.status === "kontrak") {
      this.baseBonusPercentage = 0.05;
    }
    this.bonus = this.gaji * this.baseBonusPercentage;
    this.totalGaji = this.gaji + this.bonus;
    return this.totalGaji;
  }
}

class KaryawanTetap extends Karyawan {
  getInfo() {
    return console.log(
      `Budi, Karyawan tetap mendapatkan gaji bulanan ${this.calculateSalary()}`
    );
  }
}

class KaryawanKontrak extends Karyawan {
  getInfo() {
    return console.log(
      `Sita, Karyawan ${
        this.status
      } mendapatkan gaji bulanan ${this.calculateSalary()}`
    );
  }
}

const karyawanTetap = new KaryawanTetap(8000000, "tetap");
karyawanTetap.getInfo();
const karyawanKontrak = new KaryawanKontrak(6000000, "kontrak");
karyawanKontrak.getInfo();
