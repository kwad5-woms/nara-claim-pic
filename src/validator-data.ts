export const validatorData = {
  "generatedAt": "2026-12-10T16:09:47+07:00",
  "source": "nara-claim-validator src/data/mockData.js (CLM-2026-1049), skenario APPROVED",
  "customer": {
    "id": "CUST-0002",
    "namaLengkap": "Bagas Mahendra",
    "nomorTelepon": "081200001049",
    "email": "bagas.mahendra@email.com",
    "nik": "3174021405910002",
    "alamatLengkap": "Jl. Kemang Selatan VIII No. 14",
    "provinsi": "DKI Jakarta",
    "kotaKabupaten": "Jakarta Selatan",
    "kecamatan": "Mampang Prapatan",
    "kodePos": "12730",
    "kendaraan": [
      {
        "id": "v3",
        "merekModel": "Honda CR-V Turbo",
        "nomorPolisi": "B 1829 BGM",
        "tahun": 2023,
        "warna": "Hitam",
        "nomorRangka": "MHRRW1850PJ104901",
        "nomorMesin": "L15B7104901",
        "statusKepemilikan": "Pribadi",
        "nomorPolis": "POL-26-38149"
      }
    ]
  },
  "claims": [
    {
      "nomorKlaim": "CLM-2026-1049",
      "customerId": "CUST-0002",
      "status": "In Progress",
      "tahapSaatIni": "Surat Perintah Kerja (SPK)",
      "tanggalPengajuan": "2026-08-22T09:00:00+07:00",
      "catatanValidator": "Validasi selesai untuk skenario approval.",
      "kendaraan": {
        "id": "v3",
        "merekModel": "Honda CR-V Turbo",
        "nomorPolisi": "B 1829 BGM",
        "tahun": 2023,
        "warna": "Hitam",
        "nomorRangka": "MHRRW1850PJ104901",
        "nomorMesin": "L15B7104901",
        "statusKepemilikan": "Pribadi",
        "nomorPolis": "POL-26-38149"
      },
      "laporanKejadian": {
        "waktuKejadian": "2026-08-22T08:15:00+07:00",
        "lokasi": "Jl. Rasuna Said, Kuningan, Jakarta Selatan",
        "latitude": -6.2215,
        "longitude": 106.8321,
        "jenisKejadian": "Ditabrak",
        "pihakKetiga": true,
        "kronologi": "Kendaraan terserempet angkutan umum saat berbelok di persimpangan Kuningan sehingga beberapa panel sisi kiri mengalami goresan dan penyok."
      },
      "kerusakan": [
        {
          "area": "Samping Kiri",
          "komponen": "Pintu",
          "kondisi": "Penyok",
          "foto": []
        },
        {
          "area": "Depan",
          "komponen": "Lampu",
          "kondisi": "Pecah",
          "foto": []
        },
        {
          "area": "Samping Kiri",
          "komponen": "Velg",
          "kondisi": "Baret",
          "foto": []
        }
      ],
      "wilayahBengkel": "Jakarta Selatan",
      "bengkel": {
        "nama": "Bengkel AutoCare Cilandak",
        "alamat": "Jl. TB Simatupang No. 8, Cilandak"
      },
      "dokumen": [],
      "timeline": [
        {
          "tahap": "Claim Report",
          "status": "Completed",
          "waktu": "2026-08-22T09:00:00+07:00"
        },
        {
          "tahap": "Claim Validation",
          "status": "Completed",
          "waktu": "2026-08-22T14:00:00+07:00"
        },
        {
          "tahap": "Claim Approval",
          "status": "Completed",
          "waktu": "2026-12-10T16:09:47+07:00"
        },
        {
          "tahap": "Surat Perintah Kerja (SPK)",
          "status": "In Progress",
          "waktu": "2026-12-10T16:09:47+07:00"
        },
        {
          "tahap": "Workshop Progress",
          "status": "Pending",
          "waktu": null
        },
        {
          "tahap": "Workshop Finish",
          "status": "Pending",
          "waktu": null
        },
        {
          "tahap": "Close Claim",
          "status": "Pending",
          "waktu": null
        }
      ]
    }
  ]
}
