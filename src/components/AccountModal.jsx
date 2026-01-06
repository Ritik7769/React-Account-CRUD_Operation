import { X } from 'lucide-react';

export default function AccountModal({
  isOpen,
  onClose,
  onSubmit,
  formData,
  onChange,
  isEditing
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center">
      <div className="bg-white p-6 rounded-lg w-full max-w-md">
        <div className="flex justify-between mb-4">
          <h2 className="text-xl font-bold">
            {isEditing ? 'Edit Account' : 'New Account'}
          </h2>
          <button onClick={onClose}>
            <X />
          </button>
        </div>

        <input
          name="accountNumber"
          value={formData.accountNumber}
          onChange={onChange}
          placeholder="Account Number"
          className="w-full border p-2 mb-3"
        />

        <input
          name="holderName"
          value={formData.holderName}
          onChange={onChange}
          placeholder="Holder Name"
          className="w-full border p-2 mb-3"
        />

        <select
          name="type"
          value={formData.type}
          onChange={onChange}
          className="w-full border p-2 mb-3"
        >
          <option value="Checking">Checking</option>
          <option value="Savings">Savings</option>
        </select>

        <input
          type="number"
          name="balance"
          value={formData.balance}
          onChange={onChange}
          placeholder="Balance"
          className="w-full border p-2 mb-4"
        />

        <div className="flex gap-2">
          <button onClick={onClose} className="flex-1 border py-2">
            Cancel
          </button>
          <button onClick={onSubmit} className="flex-1 bg-indigo-600 text-white py-2">
            {isEditing ? 'Update' : 'Create'}
          </button>
        </div>
      </div>
    </div>
  );
}
