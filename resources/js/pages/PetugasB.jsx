import React, { useEffect, useState } from 'react'
import axios from 'axios'

export default function PetugasBValidasi(){
  const [items, setItems] = useState([])
  const [open, setOpen] = useState(null)
  const [qtyB, setQtyB] = useState('')
  const [error, setError] = useState('')
  const load = async () => {
    const { data } = await axios.get('/api/validations/purchases')
    setItems(data.data)
  }
  useEffect(() => { load() }, [])
  const start = (id) => { setOpen(id); setQtyB(''); setError('') }
  const submit = async (id) => {
    setError('')
    try {
      await axios.post(`/api/validations/purchases/${id}/validate`, { qty_b: Number(qtyB) })
      setOpen(null)
      await load()
    } catch {
      setError('Gagal validasi')
    }
  }
  return (
    <div className="panel">
      <div className="title">Validasi Pembelian (Petugas B)</div>
      <div className="muted">Daftar pembelian berstatus pending</div>
      <div className="spacer" />
      <table className="table">
        <thead>
          <tr>
            <th>Nama</th><th>Harga</th><th>Catatan</th><th>Status</th><th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {items.map(it => (
            <tr key={it.id}>
              <td>{it.accessory_name}</td>
              <td>{it.price}</td>
              <td>{it.note || ''}</td>
              <td><span className={`status ${it.status}`}>{it.status}</span></td>
              <td><button className="button" onClick={()=>start(it.id)}>Validasi</button></td>
            </tr>
          ))}
        </tbody>
      </table>
      {open && (
        <div className="modal-backdrop" onClick={()=>setOpen(null)}>
          <div className="panel modal" onClick={e=>e.stopPropagation()}>
            <div className="title">Input Qty Validasi</div>
            <div className="form">
              <input className="input" type="number" min={1} placeholder="Qty Validasi" value={qtyB} onChange={e=>setQtyB(e.target.value)} />
              {error && <div className="muted" style={{color:'#ef4444'}}>{error}</div>}
              <div className="row">
                <button className="button success" onClick={()=>submit(open)}>Simpan</button>
                <button className="button secondary" onClick={()=>setOpen(null)}>Batal</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}