// ==========================================
// DATA AWAL
// ==========================================

const defaultReports = [
    {
        id: 1,
        tiket: "TKT-2026-0001",
        judul: "AC tidak dingin",
        kategori: "AC",
        lokasi: "Gedung B - Ruang 2.4",
        deskripsi: "AC tidak mengeluarkan udara dingin.",
        status: "Terkirim",
        pelapor: "Mahasiswa",
        teknisi: "-"
    },
    {
        id: 2,
        tiket: "TKT-2026-0002",
        judul: "Proyektor tidak menyala",
        kategori: "Proyektor",
        lokasi: "Gedung A - Ruang 1.2",
        deskripsi: "Proyektor tidak dapat digunakan.",
        status: "Dalam Perbaikan",
        pelapor: "Mahasiswa",
        teknisi: "Teknisi 1"
    }
];


// ==========================================
// LOCAL STORAGE
// ==========================================

function getReports() {
    let reports = localStorage.getItem("sipekaReports");

    if (!reports) {
        localStorage.setItem(
            "sipekaReports",
            JSON.stringify(defaultReports)
        );

        return defaultReports;
    }

    return JSON.parse(reports);
}


function saveReports(reports) {
    localStorage.setItem(
        "sipekaReports",
        JSON.stringify(reports)
    );
}


// ==========================================
// LOGIN
// ==========================================

function loginUser(event) {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    if (email === "" || password === "") {
        alert("Email dan kata sandi wajib diisi.");
        return;
    }

    alert("Login berhasil!");

    window.location.href = "pelapor/beranda.html";
}

function daftarUser(event) {
    event.preventDefault();

    const nama = document.getElementById("nama").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const konfirmasiPassword =
        document.getElementById("konfirmasiPassword").value;

    if (password !== konfirmasiPassword) {
        alert("Konfirmasi kata sandi tidak sesuai.");
        return;
    }

    alert("Akun berhasil dibuat. Silakan masuk.");

    window.location.href = "login.html";
}
// ==========================================
// LOGOUT
// ==========================================

function logout() {
    localStorage.removeItem("userEmail");
    localStorage.removeItem("userRole");

    window.location.href = "../login.html";
}


// ==========================================
// FORMAT STATUS
// ==========================================

function getStatusClass(status) {
    switch (status) {
        case "Terkirim":
            return "status-terkirim";

        case "Diverifikasi":
            return "status-diverifikasi";

        case "Ditugaskan":
            return "status-ditugaskan";

        case "Dalam Perbaikan":
            return "status-diperbaiki";

        case "Selesai":
            return "status-selesai";

        case "Ditolak":
            return "status-ditolak";

        default:
            return "status-terkirim";
    }
}


// ==========================================
// FORMAT STATUS HTML
// ==========================================

function statusBadge(status) {
    return `
        <span class="status ${getStatusClass(status)}">
            ${status}
        </span>
    `;
}


// ==========================================
// NOMOR TIKET
// ==========================================

function buatNomorTiket() {
    const tahun = new Date().getFullYear();

    const nomor =
        Math.floor(Math.random() * 9000) + 1000;

    return `TKT-${tahun}-${nomor}`;
}


// ==========================================
// BUAT LAPORAN
// ==========================================

function buatLaporan(event) {
    event.preventDefault();

    const judul =
        document.getElementById("judul").value;

    const kategori =
        document.getElementById("kategori").value;

    const lokasi =
        document.getElementById("lokasi").value;

    const deskripsi =
        document.getElementById("deskripsi").value;

    const foto =
        document.getElementById("foto").files[0];

    if (
        judul === "" ||
        kategori === "" ||
        lokasi === ""
    ) {
        alert("Isian wajib belum lengkap.");
        return;
    }

    if (foto) {

        const maxSize = 5 * 1024 * 1024;

        const allowedType = [
            "image/jpeg",
            "image/png"
        ];

        if (foto.size > maxSize) {
            alert("Ukuran foto maksimal 5 MB.");
            return;
        }

        if (!allowedType.includes(foto.type)) {
            alert("Foto harus JPG atau PNG.");
            return;
        }
    }

    const reports = getReports();

    const laporanBaru = {
        id: Date.now(),
        tiket: buatNomorTiket(),
        judul: judul,
        kategori: kategori,
        lokasi: lokasi,
        deskripsi: deskripsi,
        status: "Terkirim",
        pelapor: localStorage.getItem("userEmail")
            || "Mahasiswa",
        teknisi: "-"
    };

    reports.push(laporanBaru);

    saveReports(reports);

    alert(
        `Laporan berhasil dikirim.\nNomor tiket: ${laporanBaru.tiket}`
    );

    window.location.href = "riwayat.html";
}


// ==========================================
// HITUNG STATUS
// ==========================================

function countStatus(status) {

    const reports = getReports();

    return reports.filter(
        report => report.status === status
    ).length;
}


// ==========================================
// DASHBOARD PELAPOR
// ==========================================

function loadPelaporDashboard() {

    const reports = getReports();

    const total =
        document.getElementById("totalLaporan");

    const aktif =
        document.getElementById("laporanAktif");

    const selesai =
        document.getElementById("laporanSelesai");

    if (total) {
        total.textContent = reports.length;
    }

    if (aktif) {
        aktif.textContent =
            reports.filter(
                r =>
                    r.status !== "Selesai" &&
                    r.status !== "Ditolak"
            ).length;
    }

    if (selesai) {
        selesai.textContent =
            countStatus("Selesai");
    }
}


// ==========================================
// RIWAYAT LAPORAN
// ==========================================

function loadRiwayat() {

    const container =
        document.getElementById("riwayatList");

    if (!container) {
        return;
    }

    const reports = getReports();

    if (reports.length === 0) {

        container.innerHTML = `
            <div class="alert">
                Belum ada laporan.
            </div>
        `;

        return;
    }

    container.innerHTML = reports.map(report => {

        return `
            <div class="card">

                <div style="display:flex; justify-content:space-between; gap:20px;">

                    <div>
                        <strong>${report.tiket}</strong>

                        <h3>
                            ${report.judul}
                        </h3>

                        <p>
                            ${report.lokasi}
                        </p>

                        <p class="text-muted">
                            ${report.deskripsi}
                        </p>
                    </div>

                    <div>
                        ${statusBadge(report.status)}
                    </div>

                </div>

                <br>

                <a
                    href="lacak-tiket.html?tiket=${report.tiket}"
                    class="btn btn-outline"
                >
                    Lihat Detail
                </a>

            </div>
        `;

    }).join("");
}


// ==========================================
// LACAK TIKET
// ==========================================

function lacakTiket() {

    const input =
        document.getElementById("nomorTiket");

    const result =
        document.getElementById("hasilTiket");

    if (!input || !result) {
        return;
    }

    const nomor =
        input.value.trim();

    const reports =
        getReports();

    const report =
        reports.find(
            r => r.tiket === nomor
        );

    if (!report) {

        result.innerHTML = `
            <div class="alert alert-danger">
                Nomor tiket tidak ditemukan.
            </div>
        `;

        return;
    }

    result.innerHTML = `

        <div class="ticket-box">

            <div class="ticket-number">
                ${report.tiket}
            </div>

            <h2>
                ${report.judul}
            </h2>

            <p>
                <strong>Lokasi:</strong>
                ${report.lokasi}
            </p>

            <p>
                <strong>Kategori:</strong>
                ${report.kategori}
            </p>

            <p>
                <strong>Status:</strong>
                ${statusBadge(report.status)}
            </p>

        </div>

        <div class="timeline">

            <div class="timeline-item">
                <strong>Terkirim</strong>
                <p>
                    Laporan telah dikirim oleh pelapor.
                </p>
            </div>

            <div class="timeline-item">
                <strong>Diverifikasi</strong>
                <p>
                    Laporan diperiksa oleh admin.
                </p>
            </div>

            <div class="timeline-item">
                <strong>Ditugaskan</strong>
                <p>
                    Laporan diberikan kepada teknisi.
                </p>
            </div>

            <div class="timeline-item">
                <strong>Dalam Perbaikan</strong>
                <p>
                    Teknisi sedang menangani kerusakan.
                </p>
            </div>

            <div class="timeline-item">
                <strong>Selesai</strong>
                <p>
                    Perbaikan telah selesai dilakukan.
                </p>
            </div>

        </div>
    `;
}


// ==========================================
// DASHBOARD ADMIN
// ==========================================

function loadAdminDashboard() {

    const reports = getReports();

    const total =
        document.getElementById("adminTotal");

    const terkirim =
        document.getElementById("adminTerkirim");

    const proses =
        document.getElementById("adminProses");

    const selesai =
        document.getElementById("adminSelesai");

    if (total) {
        total.textContent = reports.length;
    }

    if (terkirim) {
        terkirim.textContent =
            countStatus("Terkirim");
    }

    if (proses) {
        proses.textContent =
            reports.filter(
                r =>
                    r.status === "Diverifikasi" ||
                    r.status === "Ditugaskan" ||
                    r.status === "Dalam Perbaikan"
            ).length;
    }

    if (selesai) {
        selesai.textContent =
            countStatus("Selesai");
    }
}


// ==========================================
// KELOLA LAPORAN ADMIN
// ==========================================

function loadAdminReports() {

    const tbody =
        document.getElementById("adminReportTable");

    if (!tbody) {
        return;
    }

    const reports =
        getReports();

    tbody.innerHTML = reports.map(report => {

        return `
            <tr>

                <td>
                    ${report.tiket}
                </td>

                <td>
                    ${report.judul}
                </td>

                <td>
                    ${report.kategori}
                </td>

                <td>
                    ${report.lokasi}
                </td>

                <td>
                    ${statusBadge(report.status)}
                </td>

                <td>

                    <select
                        onchange="ubahStatus(${report.id}, this.value)"
                    >

                        <option
                            ${report.status === "Terkirim" ? "selected" : ""}
                        >
                            Terkirim
                        </option>

                        <option
                            ${report.status === "Diverifikasi" ? "selected" : ""}
                        >
                            Diverifikasi
                        </option>

                        <option
                            ${report.status === "Ditugaskan" ? "selected" : ""}
                        >
                            Ditugaskan
                        </option>

                        <option
                            ${report.status === "Dalam Perbaikan" ? "selected" : ""}
                        >
                            Dalam Perbaikan
                        </option>

                        <option
                            ${report.status === "Selesai" ? "selected" : ""}
                        >
                            Selesai
                        </option>

                        <option
                            ${report.status === "Ditolak" ? "selected" : ""}
                        >
                            Ditolak
                        </option>

                    </select>

                </td>

            </tr>
        `;

    }).join("");
}


// ==========================================
// UBAH STATUS
// ==========================================

function ubahStatus(id, statusBaru) {

    const reports =
        getReports();

    const report =
        reports.find(
            r => r.id === id
        );

    if (!report) {
        return;
    }

    report.status =
        statusBaru;

    saveReports(reports);

    alert(
        `Status ${report.tiket} berhasil diubah menjadi ${statusBaru}.`
    );

    loadAdminReports();
}


// ==========================================
// TEKNISI
// ==========================================

function loadTeknisiTasks() {

    const container =
        document.getElementById("tugasTeknisi");

    if (!container) {
        return;
    }

    const reports =
        getReports();

    const tasks =
        reports.filter(
            r =>
                r.status === "Ditugaskan" ||
                r.status === "Dalam Perbaikan"
        );

    if (tasks.length === 0) {

        container.innerHTML = `
            <div class="alert">
                Tidak ada tugas yang perlu dikerjakan.
            </div>
        `;

        return;
    }

    container.innerHTML =
        tasks.map(report => {

            return `

                <div class="card">

                    <div style="
                        display:flex;
                        justify-content:space-between;
                        gap:20px;
                    ">

                        <div>

                            <strong>
                                ${report.tiket}
                            </strong>

                            <h2>
                                ${report.judul}
                            </h2>

                            <p>
                                Lokasi:
                                ${report.lokasi}
                            </p>

                            <p>
                                Kategori:
                                ${report.kategori}
                            </p>

                            <p>
                                ${report.deskripsi}
                            </p>

                        </div>

                        <div>
                            ${statusBadge(report.status)}
                        </div>

                    </div>

                    <br>

                    <button
                        class="btn btn-warning"
                        onclick="teknisiMulai(${report.id})"
                    >
                        Mulai Perbaikan
                    </button>

                    <button
                        class="btn btn-success"
                        onclick="teknisiSelesai(${report.id})"
                    >
                        Tandai Selesai
                    </button>

                </div>
            `;

        }).join("");
}


// ==========================================
// TEKNISI MULAI
// ==========================================

function teknisiMulai(id) {

    const reports =
        getReports();

    const report =
        reports.find(
            r => r.id === id
        );

    if (!report) {
        return;
    }

    report.status =
        "Dalam Perbaikan";

    saveReports(reports);

    alert(
        `${report.tiket} sedang dalam perbaikan.`
    );

    loadTeknisiTasks();
}


// ==========================================
// TEKNISI SELESAI
// ==========================================

function teknisiSelesai(id) {

    const reports =
        getReports();

    const report =
        reports.find(
            r => r.id === id
        );

    if (!report) {
        return;
    }

    report.status =
        "Selesai";

    saveReports(reports);

    alert(
        `${report.tiket} telah selesai diperbaiki.`
    );

    loadTeknisiTasks();
}


// ==========================================
// TAMPILKAN EMAIL
// ==========================================

function tampilkanUser() {

    const elements =
        document.querySelectorAll(".user-email");

    const email =
        localStorage.getItem("userEmail")
        || "Pengguna";

    elements.forEach(
        element => {
            element.textContent = email;
        }
    );
}


// ==========================================
// JALANKAN SAAT HALAMAN DIBUKA
// ==========================================

document.addEventListener(
    "DOMContentLoaded",
    function () {

        loadPelaporDashboard();

        loadRiwayat();

        loadAdminDashboard();

        loadAdminReports();

        loadTeknisiTasks();

        tampilkanUser();
    }
);
