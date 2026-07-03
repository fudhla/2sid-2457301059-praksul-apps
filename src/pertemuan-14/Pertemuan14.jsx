import { useState } from 'react';

export default function Pertemuan14() {
  const [namaKaryawan, setNamaKaryawan] = useState('');
  const [jenisCuti, setJenisCuti] = useState('Tahunan');
  const [alasanCuti, setAlasanCuti] = useState('');
  const [notifSukses, setNotifSukses] = useState(false);

  const [filterStatus, setFilterStatus] = useState('All');
  const [databaseCuti, setDatabaseCuti] = useState([
    { id: 1, nama: 'Rian Hidayat', jenis: 'Tahunan', alasan: 'Acara Pernikahan Kandung', status: 'Disetujui', tgl: '04 Juli 2026' },
    { id: 2, nama: 'Siti Aminah', jenis: 'Sakit', alasan: 'Gejala Demam Tinggi & Bedrest', status: 'Pending', tgl: '03 Juli 2026' },
    { id: 3, nama: 'Budi Santoso', jenis: 'Khusus', alasan: 'Urusan Dokumen Negara', status: 'Ditolak', tgl: '01 Juli 2026' },
  ]);

  const handleSimpanPengajuan = (e) => {
    e.preventDefault();
    
    const dataBaru = {
      id: Date.now(),
      nama: namaKaryawan,
      jenis: jenisCuti,
      alasan: alasanCuti,
      status: 'Pending',
      tgl: 'Hari Ini'
    };

    setDatabaseCuti([dataBaru, ...databaseCuti]);
    setNamaKaryawan('');
    setAlasanCuti('');
    setNotifSukses(true);
    setTimeout(() => setNotifSukses(false), 4000);
  };

  const dataTerfilter = filterStatus === 'All'
    ? databaseCuti
    : databaseCuti.filter((item) => item.status === filterStatus);

  return (
    <div className="bg-slate-900 text-slate-100 p-4 sm:p-8 rounded-3xl border border-slate-800 shadow-2xl">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-slate-800 pb-6 mb-8 gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-xs font-bold text-emerald-400 tracking-wider uppercase">HRM Enterprise System</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight mt-1">Workspace Mandiri</h1>
        </div>
        
        <div className="bg-slate-800/80 border border-slate-700/60 px-4 py-2 rounded-2xl flex items-center gap-3 shadow-inner">
          <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-black text-sm">F</div>
          <div>
            <p className="text-xs font-bold text-white leading-tight">Fudhla</p>
            <p className="text-[10px] font-mono text-slate-400">2457301059 • 2SID</p>
          </div>
        </div>
      </div>

      {/* METRICS */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div className="bg-slate-800/40 p-5 rounded-2xl border border-slate-800 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Karyawan Aktif</p>
            <p className="text-2xl font-black text-white mt-1">142 <span className="text-xs font-normal text-slate-500">Staf</span></p>
          </div>
          <div className="text-2xl bg-slate-800 w-12 h-12 rounded-xl flex items-center justify-center border border-slate-700/40">👥</div>
        </div>
        
        <div className="bg-slate-800/40 p-5 rounded-2xl border border-slate-800 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Sisa Kuota Cuti</p>
            <p className="text-2xl font-black text-indigo-400 mt-1">12 <span className="text-xs font-normal text-slate-500">Hari</span></p>
          </div>
          <div className="text-2xl bg-indigo-950/40 w-12 h-12 rounded-xl flex items-center justify-center border border-indigo-900/40">📅</div>
        </div>

        <div className="bg-slate-800/40 p-5 rounded-2xl border border-slate-800 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Menunggu Review</p>
            <p className="text-2xl font-black text-amber-500 mt-1">
              {databaseCuti.filter(i => i.status === 'Pending').length} <span className="text-xs font-normal text-slate-500">Berkas</span>
            </p>
          </div>
          <div className="text-2xl bg-amber-950/40 w-12 h-12 rounded-xl flex items-center justify-center border border-amber-900/40">⏳</div>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* FORM */}
        <div className="lg:col-span-1 bg-slate-800/50 p-6 rounded-2xl border border-slate-800/80 h-fit">
          <h3 className="text-lg font-bold text-white mb-4">Ajukan Cuti Online</h3>
          {notifSukses && (
            <div className="mb-4 p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs rounded-xl">
              ✓ Berkas cuti berhasil ditambahkan!
            </div>
          )}
          <form onSubmit={handleSimpanPengajuan} className="space-y-4">
            <div>
              <label className="block text-[11px] font-bold text-slate-400 uppercase mb-1">Nama Lengkap</label>
              <input type="text" value={namaKaryawan} onChange={(e) => setNamaKaryawan(e.target.value)} className="w-full text-sm p-3 bg-slate-900 border border-slate-700/60 rounded-xl text-white outline-none focus:border-indigo-500" required />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-400 uppercase mb-1">Kategori Absensi</label>
              <select value={jenisCuti} onChange={(e) => setJenisCuti(e.target.value)} className="w-full text-sm p-3 bg-slate-900 border border-slate-700/60 rounded-xl text-slate-300 outline-none">
                <option value="Tahunan">Cuti Reguler (Tahunan)</option>
                <option value="Sakit">Izin Sakit (Surat Dokter)</option>
                <option value="Khusus">Cuti Khusus (Menikah/Duka)</option>
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-400 uppercase mb-1">Keterangan / Alasan</label>
              <textarea value={alasanCuti} onChange={(e) => setAlasanCuti(e.target.value)} rows="3" className="w-full text-sm p-3 bg-slate-900 border border-slate-700/60 rounded-xl text-white outline-none focus:border-indigo-500 resize-none" required></textarea>
            </div>
            <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm py-3 rounded-xl transition-all shadow-lg">Kirim Berkas</button>
          </form>
        </div>

        {/* MONITORING LOG */}
        <div className="lg:col-span-2 bg-slate-800/30 p-6 rounded-2xl border border-slate-800/80">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <h3 className="text-lg font-bold text-white">Log Approval Live Monitoring</h3>
            <div className="flex bg-slate-900 p-1 rounded-xl border border-slate-800 text-[11px] font-bold">
              {['All', 'Pending', 'Disetujui', 'Ditolak'].map((status) => (
                <button key={status} onClick={() => setFilterStatus(status)} className={`px-3 py-1.5 rounded-lg transition-all ${filterStatus === status ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'}`}>{status}</button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto border border-slate-800 rounded-xl">
            <table className="w-full text-sm text-left text-slate-400">
              <thead className="bg-slate-900/60 text-slate-300 text-xs uppercase border-b border-slate-800">
                <tr>
                  <th className="px-4 py-3.5 font-bold">Karyawan</th>
                  <th className="px-4 py-3.5 font-bold">Kategori</th>
                  <th className="px-4 py-3.5 font-bold">Alasan Deskripsi</th>
                  <th className="px-4 py-3.5 font-bold text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 bg-slate-900/10">
                {dataTerfilter.length === 0 ? (
                  <tr><td colSpan="4" className="px-4 py-10 text-center text-slate-500 font-medium">Data kosong.</td></tr>
                ) : (
                  dataTerfilter.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-800/30 transition-colors">
                      <td className="px-4 py-4"><p className="font-bold text-white">{item.nama}</p><p className="text-[10px] text-slate-500 mt-0.5">{item.tgl}</p></td>
                      <td className="px-4 py-4 text-xs font-semibold text-indigo-400">{item.jenis}</td>
                      <td className="px-4 py-4 text-xs max-w-[180px] truncate text-slate-400">{item.alasan}</td>
                      <td className="px-4 py-4 text-right">
                        <span className={`text-[10px] px-2.5 py-1 rounded-md font-extrabold tracking-wide border ${item.status === 'Disetujui' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : item.status === 'Ditolak' ? 'bg-rose-500/10 text-rose-400 border-rose-500/20' : 'bg-amber-500/10 text-amber-400 border-amber-500/20'}`}>{item.status}</span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}