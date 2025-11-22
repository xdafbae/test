<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Purchase;

class PurchaseController extends Controller
{
    public function index(Request $request)
    {
        $items = Purchase::where('created_by_user_id', $request->user()->id)->orderByDesc('id')->get();
        return response()->json(['data' => $items]);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'accessory_name' => 'required|string',
            'qty_a' => 'required|integer|min:1',
            'price' => 'required|numeric|min:0',
            'note' => 'nullable|string',
        ]);
        $p = new Purchase();
        $p->accessory_name = $data['accessory_name'];
        $p->qty_a = $data['qty_a'];
        $p->price = (int) $data['price'];
        $p->note = $data['note'] ?? null;
        $p->status = 'pending';
        $p->created_by_user_id = $request->user()->id;
        $p->save();
        return response()->json(['data' => $p], 201);
    }

    public function update(Request $request, Purchase $purchase)
    {
        if ($purchase->created_by_user_id !== $request->user()->id) {
            return response()->json(['message' => 'Forbidden'], 403);
        }
        $data = $request->validate([
            'accessory_name' => 'required|string',
            'qty_a' => 'required|integer|min:1',
            'price' => 'required|numeric|min:0',
            'note' => 'nullable|string',
        ]);
        $purchase->accessory_name = $data['accessory_name'];
        $purchase->qty_a = $data['qty_a'];
        $purchase->price = (int) $data['price'];
        $purchase->note = $data['note'] ?? null;
        $purchase->save();
        return response()->json(['data' => $purchase]);
    }

    public function destroy(Request $request, Purchase $purchase)
    {
        if ($purchase->created_by_user_id !== $request->user()->id) {
            return response()->json(['message' => 'Forbidden'], 403);
        }
        $purchase->delete();
        return response()->json(['ok' => true]);
    }

    public function forValidation(Request $request)
    {
        $items = Purchase::where('status', 'pending')
            ->orderByDesc('id')
            ->get(['id', 'accessory_name', 'price', 'note', 'status']);
        return response()->json(['data' => $items]);
    }

    public function validateByB(Request $request, Purchase $purchase)
    {
        if ($purchase->status !== 'pending') {
            return response()->json(['message' => 'Sudah divalidasi'], 422);
        }
        $data = $request->validate([
            'qty_b' => 'required|integer|min:1',
        ]);
        $purchase->qty_b = $data['qty_b'];
        $purchase->validated_by_user_id = $request->user()->id;
        $purchase->validated_at = now();
        $purchase->status = ($purchase->qty_b === $purchase->qty_a) ? 'valid' : 'invalid';
        $purchase->save();
        $resp = $purchase->only(['id','accessory_name','price','note','status']);
        return response()->json(['data' => $resp]);
    }
}