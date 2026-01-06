import { Edit2, Trash2 } from 'lucide-react';

export default function AccountCard({ account, onEdit, onDelete }) {
  return (
    <div className="bg-gray-50 rounded-lg p-4 border">
      <div className="flex justify-between mb-2">
        <div>
          <p className="text-xs text-gray-500">Account Number</p>
          <p className="font-semibold">{account.accountNumber}</p>
        </div>
        <span className="text-xs font-semibold">{account.type}</span>
      </div>

      <p className="text-sm text-gray-700">{account.holderName}</p>
      <p className="text-lg font-bold mt-2">${account.balance.toFixed(2)}</p>

      <div className="flex gap-2 mt-4">
        <button
          onClick={() => onEdit(account)}
          className="flex-1 bg-indigo-600 text-white py-2 rounded"
        >
          <Edit2 size={16} className="inline" /> Edit
        </button>
        <button
          onClick={() => onDelete(account.id)}
          className="flex-1 bg-red-600 text-white py-2 rounded"
        >
          <Trash2 size={16} className="inline" /> Delete
        </button>
      </div>
    </div>
  );
}
