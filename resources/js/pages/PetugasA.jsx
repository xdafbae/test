import React, { useEffect, useState } from 'react'
import axios from 'axios'

export default function PetugasAPembelian(){
  const [items, setItems] = useState([])
  const [form, setForm] = useState({ nama:'', qty:1, harga:0, catatan:'' })
  const [editing, setEditing] = useState(null)
  const [editForm, setEditForm] = useState({ nama:'', qty:1, harga:0, catatan:'' })
  const load = async () => {
    const { data } = await axios.get('/api/purchases')
    setItems(data.data)
  }
  useEffect(() => { load() }, [])
  const create = async e => {
    e.preventDefault()
    await axios.post('/api/purchases', { accessory_name: form.nama, qty_a: Number(form.qty), price: Number(form.harga), note: form.catatan })
    setForm({ nama:'', qty:1, harga:0, catatan:'' })
    await load()
  }
  const startEdit = (it) => { setEditing(it.id); setEditForm({ nama: it.accessory_name, qty: it.qty_a, harga: it.price, catatan: it.note || '' }) }
  const save = async id => {
    await axios.put(`/api/purchases/${id}`, { accessory_name: editForm.nama, qty_a: Number(editForm.qty), price: Number(editForm.harga), note: editForm.catatan })
    setEditing(null)
    await load()
  }
  const remove = async id => { await axios.delete(`/api/purchases/${id}`); await load() }
  return (
    <div className="panel">
      <div className="title">Pembelian Aksesoris (Petugas A)</div>
      <form onSubmit={create} className="form" style={{maxWidth:560}}>
        <input className="input" placeholder="Nama Aksesoris" value={form.nama} onChange={e=>setForm(f=>({ ...f, nama:e.target.value }))} />
        <div className="row">
          <input className="input" style={{maxWidth:160}} placeholder="Qty" type="number" min={1} value={form.qty} onChange={e=>setForm(f=>({ ...f, qty:e.target.value }))} />
          <input className="input" placeholder="Harga" type="number" min={0} value={form.harga} onChange={e=>setForm(f=>({ ...f, harga:e.target.value }))} />
        </div>
        <input className="input" placeholder="Catatan (opsional)" value={form.catatan} onChange={e=>setForm(f=>({ ...f, catatan:e.target.value }))} />
        <button className="button" type="submit">Tambah</button>
      </form>
      <div className="spacer" />
      <table className="table">
        <thead>
          <tr>
            <th>Nama</th><th>Qty</th><th>Harga</th><th>Catatan</th><th>Status</th><th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {items.map(it => (
            <tr key={it.id}>
              <td>{editing===it.id ? (<input className="input" value={editForm.nama} onChange={e=>setEditForm(f=>({ ...f, nama:e.target.value }))} />) : it.accessory_name}</td>
              <td>{editing===it.id ? (<input className="input" type="number" min={1} value={editForm.qty} onChange={e=>setEditForm(f=>({ ...f, qty:e.target.value }))} />) : it.qty_a}</td>
              <td>{editing===it.id ? (<input className="input" type="number" min={0} value={editForm.harga} onChange={e=>setEditForm(f=>({ ...f, harga:e.target.value }))} />) : it.price}</td>
              <td>{editing===it.id ? (<input className="input" value={editForm.catatan} onChange={e=>setEditForm(f=>({ ...f, catatan:e.target.value }))} />) : (it.note || '')}</td>
              <td><span className={`status ${it.status}`}>{it.status}</span></td>
              <td>
                {editing===it.id ? (
                  <div className="row">
                    <button className="button success" onClick={()=>save(it.id)}>Simpan</button>
                    <button className="button secondary" onClick={()=>setEditing(null)}>Batal</button>
                  </div>
                ) : (
                  <div className="row">
                    <button className="button" onClick={()=>startEdit(it)}>Edit</button>
                    <button className="button danger" onClick={()=>remove(it.id)}>Hapus</button>
                  </div>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}