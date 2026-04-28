import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { HiOutlineMail, HiOutlineLockClosed, HiOutlineUser, HiOutlineArrowRight } from 'react-icons/hi';

const Signup = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) { toast.error('Email and password are required.'); return; }
    if (password.length < 6) { toast.error('Password must be at least 6 characters.'); return; }
    if (password !== confirmPassword) { toast.error('Passwords do not match.'); return; }
    setLoading(true);
    try {
      await signup(email, password, name);
      toast.success('Account created successfully!');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Signup failed.');
    } finally { setLoading(false); }
  };

  return (
    <div style={{ minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center', padding:'20px', position:'relative' }}>
      <div className="bg-pattern" />
      <div className="animate-fade-in-up" style={{ width:'100%', maxWidth:'440px' }}>
        <div style={{ textAlign:'center', marginBottom:'40px' }}>
          <div style={{ width:'60px', height:'60px', borderRadius:'var(--radius-md)', background:'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 20px', fontSize:'1.6rem' }}>🚀</div>
          <h1 style={{ fontSize:'2rem', fontWeight:800, marginBottom:'8px', letterSpacing:'-1px' }}>Create <span className="gradient-text">Account</span></h1>
          <p style={{ color:'var(--text-secondary)', fontSize:'0.95rem' }}>Start managing your tasks today</p>
        </div>
        <div className="glass" style={{ padding:'36px', borderRadius:'var(--radius-lg)', boxShadow:'var(--shadow-lg)' }}>
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom:'18px' }}>
              <label style={{ display:'block', fontSize:'0.85rem', fontWeight:600, color:'var(--text-secondary)', marginBottom:'8px' }}>Full Name (optional)</label>
              <div style={{ position:'relative' }}>
                <HiOutlineUser size={18} style={{ position:'absolute', left:'14px', top:'50%', transform:'translateY(-50%)', color:'var(--text-muted)' }} />
                <input type="text" id="signup-name" placeholder="John Doe" value={name} onChange={(e)=>setName(e.target.value)} className="input-field" style={{ paddingLeft:'42px' }} />
              </div>
            </div>
            <div style={{ marginBottom:'18px' }}>
              <label style={{ display:'block', fontSize:'0.85rem', fontWeight:600, color:'var(--text-secondary)', marginBottom:'8px' }}>Email Address</label>
              <div style={{ position:'relative' }}>
                <HiOutlineMail size={18} style={{ position:'absolute', left:'14px', top:'50%', transform:'translateY(-50%)', color:'var(--text-muted)' }} />
                <input type="email" id="signup-email" placeholder="you@example.com" value={email} onChange={(e)=>setEmail(e.target.value)} className="input-field" style={{ paddingLeft:'42px' }} autoComplete="email" />
              </div>
            </div>
            <div style={{ marginBottom:'18px' }}>
              <label style={{ display:'block', fontSize:'0.85rem', fontWeight:600, color:'var(--text-secondary)', marginBottom:'8px' }}>Password</label>
              <div style={{ position:'relative' }}>
                <HiOutlineLockClosed size={18} style={{ position:'absolute', left:'14px', top:'50%', transform:'translateY(-50%)', color:'var(--text-muted)' }} />
                <input type="password" id="signup-password" placeholder="Min 6 characters" value={password} onChange={(e)=>setPassword(e.target.value)} className="input-field" style={{ paddingLeft:'42px' }} autoComplete="new-password" />
              </div>
            </div>
            <div style={{ marginBottom:'28px' }}>
              <label style={{ display:'block', fontSize:'0.85rem', fontWeight:600, color:'var(--text-secondary)', marginBottom:'8px' }}>Confirm Password</label>
              <div style={{ position:'relative' }}>
                <HiOutlineLockClosed size={18} style={{ position:'absolute', left:'14px', top:'50%', transform:'translateY(-50%)', color:'var(--text-muted)' }} />
                <input type="password" id="signup-confirm" placeholder="Re-enter password" value={confirmPassword} onChange={(e)=>setConfirmPassword(e.target.value)} className="input-field" style={{ paddingLeft:'42px' }} autoComplete="new-password" />
              </div>
            </div>
            <button type="submit" id="signup-submit" className="btn-primary" disabled={loading} style={{ width:'100%', display:'flex', alignItems:'center', justifyContent:'center', gap:'8px', padding:'14px', fontSize:'1rem' }}>
              {loading ? 'Creating account...' : <><span>Create Account</span><HiOutlineArrowRight size={18}/></>}
            </button>
          </form>
          <div style={{ display:'flex', alignItems:'center', gap:'16px', margin:'28px 0' }}>
            <div style={{ flex:1, height:'1px', background:'var(--border-color)' }} />
            <span style={{ fontSize:'0.8rem', color:'var(--text-muted)' }}>or</span>
            <div style={{ flex:1, height:'1px', background:'var(--border-color)' }} />
          </div>
          <p style={{ textAlign:'center', fontSize:'0.9rem', color:'var(--text-secondary)' }}>
            Already have an account?{' '}
            <Link to="/login" id="goto-login" style={{ color:'var(--accent-primary)', fontWeight:600, textDecoration:'none' }}>Sign in →</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
