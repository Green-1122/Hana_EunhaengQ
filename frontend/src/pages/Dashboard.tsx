import React from 'react';
import { useAuth } from '../context/AuthContext';
import { accountService, transactionService, billService, savingsGoalService } from '../services/api';

interface Account {
  id: string;
  account_number: string;
  balance: number;
  account_type: string;
}

const Dashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const [accounts, setAccounts] = React.useState<Account[]>([]);
  const [selectedAccount, setSelectedAccount] = React.useState<string>('');
  const [loading, setLoading] = React.useState(true);
  const [tab, setTab] = React.useState('accounts');

  React.useEffect(() => {
    loadAccounts();
  }, []);

  const loadAccounts = async () => {
    try {
      const res = await accountService.getAccounts();
      setAccounts(res.data.data);
      if (res.data.data.length > 0) {
        setSelectedAccount(res.data.data[0].id);
      }
    } catch (error) {
      console.error('Failed to load accounts:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    window.location.href = '/login';
  };

  if (loading) return <div style={styles.container}>Loading...</div>;

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1>Banking System</h1>
        <div style={styles.userInfo}>
          <span>{user?.first_name} {user?.last_name}</span>
          <button onClick={handleLogout} style={styles.logoutBtn}>Logout</button>
        </div>
      </header>

      <div style={styles.content}>
        <nav style={styles.nav}>
          <button
            style={{ ...styles.navBtn, ...(tab === 'accounts' ? styles.active : {}) }}
            onClick={() => setTab('accounts')}
          >
            Accounts
          </button>
          <button
            style={{ ...styles.navBtn, ...(tab === 'transactions' ? styles.active : {}) }}
            onClick={() => setTab('transactions')}
          >
            Transactions
          </button>
          <button
            style={{ ...styles.navBtn, ...(tab === 'bills' ? styles.active : {}) }}
            onClick={() => setTab('bills')}
          >
            Bills
          </button>
          <button
            style={{ ...styles.navBtn, ...(tab === 'goals' ? styles.active : {}) }}
            onClick={() => setTab('goals')}
          >
            Savings Goals
          </button>
        </nav>

        <main style={styles.main}>
          {tab === 'accounts' && (
            <div>
              <h2>Your Accounts</h2>
              <div style={styles.accountsList}>
                {accounts.map((account) => (
                  <div key={account.id} style={styles.accountCard}>
                    <h3>{account.account_type.toUpperCase()}</h3>
                    <p>Account #: {account.account_number}</p>
                    <p style={styles.balance}>Balance: ${account.balance.toFixed(2)}</p>
                  </div>
                ))}
              </div>
              <button
                onClick={() => {
                  const type = prompt('Enter account type (savings/checking):');
                  if (type) {
                    accountService.createAccount(type).then(loadAccounts);
                  }
                }}
                style={styles.primaryBtn}
              >
                Add Account
              </button>
            </div>
          )}

          {tab === 'transactions' && selectedAccount && (
            <div>
              <h2>Transactions</h2>
              <div style={styles.actionButtons}>
                <button
                  onClick={() => {
                    const amount = prompt('Enter deposit amount:');
                    if (amount) {
                      transactionService.deposit(selectedAccount, parseFloat(amount))
                        .then(loadAccounts);
                    }
                  }}
                  style={styles.primaryBtn}
                >
                  Deposit
                </button>
                <button
                  onClick={() => {
                    const amount = prompt('Enter withdrawal amount:');
                    if (amount) {
                      transactionService.withdraw(selectedAccount, parseFloat(amount))
                        .then(loadAccounts);
                    }
                  }}
                  style={styles.primaryBtn}
                >
                  Withdraw
                </button>
                <button
                  onClick={() => {
                    const toAccount = prompt('Enter recipient account ID:');
                    if (toAccount) {
                      const amount = prompt('Enter transfer amount:');
                      if (amount) {
                        transactionService.transfer(selectedAccount, toAccount, parseFloat(amount))
                          .then(loadAccounts);
                      }
                    }
                  }}
                  style={styles.primaryBtn}
                >
                  Transfer
                </button>
              </div>
            </div>
          )}

          {tab === 'bills' && selectedAccount && (
            <div>
              <h2>Bills</h2>
              <button
                onClick={() => {
                  const payee = prompt('Enter payee name:');
                  if (payee) {
                    const amount = prompt('Enter bill amount:');
                    if (amount) {
                      const dueDate = prompt('Enter due date (YYYY-MM-DD):');
                      if (dueDate) {
                        billService.createBill(selectedAccount, payee, parseFloat(amount), dueDate)
                          .then(() => alert('Bill created'));
                      }
                    }
                  }
                }}
                style={styles.primaryBtn}
              >
                Add Bill
              </button>
            </div>
          )}

          {tab === 'goals' && selectedAccount && (
            <div>
              <h2>Savings Goals</h2>
              <button
                onClick={() => {
                  const name = prompt('Enter goal name:');
                  if (name) {
                    const amount = prompt('Enter target amount:');
                    if (amount) {
                      savingsGoalService.createGoal(selectedAccount, name, parseFloat(amount))
                        .then(() => alert('Goal created'));
                    }
                  }
                }}
                style={styles.primaryBtn}
              >
                Add Goal
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#f5f5f5',
  } as React.CSSProperties,
  header: {
    backgroundColor: '#007bff',
    color: 'white',
    padding: '20px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  } as React.CSSProperties,
  userInfo: {
    display: 'flex',
    gap: '20px',
    alignItems: 'center',
  } as React.CSSProperties,
  logoutBtn: {
    padding: '8px 16px',
    backgroundColor: '#dc3545',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
  } as React.CSSProperties,
  content: {
    display: 'flex',
    maxWidth: '1200px',
    margin: '0 auto',
  } as React.CSSProperties,
  nav: {
    backgroundColor: 'white',
    padding: '20px',
    minWidth: '200px',
    borderRight: '1px solid #ddd',
  } as React.CSSProperties,
  navBtn: {
    display: 'block',
    width: '100%',
    padding: '10px',
    marginBottom: '10px',
    backgroundColor: '#f0f0f0',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    textAlign: 'left',
  } as React.CSSProperties,
  active: {
    backgroundColor: '#007bff',
    color: 'white',
  } as React.CSSProperties,
  main: {
    flex: 1,
    padding: '20px',
  } as React.CSSProperties,
  accountsList: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '20px',
    marginBottom: '20px',
  } as React.CSSProperties,
  accountCard: {
    backgroundColor: 'white',
    padding: '20px',
    borderRadius: '8px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
  } as React.CSSProperties,
  balance: {
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#28a745',
  } as React.CSSProperties,
  primaryBtn: {
    padding: '10px 20px',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '14px',
    marginRight: '10px',
  } as React.CSSProperties,
  actionButtons: {
    marginBottom: '20px',
  } as React.CSSProperties,
};

export default Dashboard;
