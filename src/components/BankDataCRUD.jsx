import { useState } from 'react';
import { Plus, DollarSign } from 'lucide-react';
import { initialAccounts } from '../data/initialAccounts';
import AccountTable from './AccountTable';
import AccountCard from './AccountCard';
import AccountModal from './AccountModal';

export default function BankDataCRUD() {
  const [accounts, setAccounts] = useState(initialAccounts);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingAccount, setEditingAccount] = useState(null);

  const [formData, setFormData] = useState({
    accountNumber: '',
    holderName: '',
    balance: '',
    type: 'Checking'
  });

  const openModal = (account = null) => {
    setEditingAccount(account);
    setFormData(account || { accountNumber: '', holderName: '', balance: '', type: 'Checking' });
    setIsModalOpen(true);
  };

  const handleSubmit = () => {
    if (editingAccount) {
      setAccounts(accounts.map(a =>
        a.id === editingAccount.id ? { ...formData, id: a.id, balance: +formData.balance } : a
      ));
    } else {
      setAccounts([...accounts, { ...formData, id: Date.now(), balance: +formData.balance }]);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="p-6">
      <div className="flex justify-between mb-4">
        <h1 className="text-2xl font-bold flex gap-2">
          <DollarSign /> Bank Account Management
        </h1>
        <button onClick={() => openModal()} className="bg-indigo-600 text-white px-4 py-2 rounded">
          <Plus /> New Account
        </button>
      </div>

      <AccountTable accounts={accounts} onEdit={openModal} onDelete={id => setAccounts(accounts.filter(a => a.id !== id))} />

      <div className="lg:hidden space-y-4">
        {accounts.map(acc => (
          <AccountCard
            key={acc.id}
            account={acc}
            onEdit={openModal}
            onDelete={id => setAccounts(accounts.filter(a => a.id !== id))}
          />
        ))}
      </div>

      <AccountModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        formData={formData}
        onChange={e => setFormData({ ...formData, [e.target.name]: e.target.value })}
        isEditing={!!editingAccount}
      />
    </div>
  );
}
