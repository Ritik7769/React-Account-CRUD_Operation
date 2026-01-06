import { Edit2, Trash2 } from 'lucide-react';

export default function AccountTable({ accounts, onEdit, onDelete }) {
  return (
    <div className="hidden lg:block overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="bg-gray-50 border-b-2 border-gray-200">
            <th className="px-6 py-3 text-left text-xs font-semibold">Account Number</th>
            <th className="px-6 py-3 text-left text-xs font-semibold">Holder Name</th>
            <th className="px-6 py-3 text-left text-xs font-semibold">Type</th>
            <th className="px-6 py-3 text-left text-xs font-semibold">Balance</th>
            <th className="px-6 py-3 text-left text-xs font-semibold">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y">
          {accounts.map(acc => (
            <tr key={acc.id} className="hover:bg-gray-50">
              <td className="px-6 py-4">{acc.accountNumber}</td>
              <td className="px-6 py-4">{acc.holderName}</td>
              <td className="px-6 py-4">{acc.type}</td>
              <td className="px-6 py-4 font-semibold">${acc.balance.toFixed(2)}</td>
              <td className="px-6 py-4 flex gap-2">
                <button onClick={() => onEdit(acc)} className="text-indigo-600">
                  <Edit2 size={16} />
                </button>
                <button onClick={() => onDelete(acc.id)} className="text-red-600">
                  <Trash2 size={16} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
