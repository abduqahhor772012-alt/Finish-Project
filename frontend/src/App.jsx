import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import RoleSelect from './pages/RoleSelect';
import Auth from './pages/Auth';
import { translations, mapError } from './translations';
import { 
  User, GraduationCap, ShieldCheck, LogIn, LogOut, Loader2, Eye, EyeOff, 
  Users, BookOpen, LayoutDashboard, PlusCircle, Settings, Menu, Edit2, Trash2, Key, 
  Search, TrendingUp, BarChart3, PieChart as PieIcon, CreditCard, Bell, 
  ChevronRight, BrainCircuit, Activity, FileText, Download, Target, Flame, Clock,
  Sun, Moon, Award, Coins, Wallet
} from 'lucide-react';

const API_URL = 'http://localhost:5000/api';

const availableQuizzes = [
  {
    id: 'react-basics',
    title: 'React Asoslari Testi',
    titleRu: 'Тест по основам React',
    titleEn: 'React Basics Quiz',
    description: 'React state, props, JSX va komponentlar bo\'yicha asosiy savollar.',
    descriptionRu: 'Базовые вопросы по React state, props, JSX и компонентам.',
    descriptionEn: 'Basic questions on React state, props, JSX, and components.',
    questions: [
      {
        question: 'React-da komponent holatini saqlash uchun qaysi hook ishlatiladi?',
        questionRu: 'Какой хук используется для хранения состояния компонента в React?',
        questionEn: 'Which hook is used to store component state in React?',
        options: ['useEffect', 'useState', 'useContext', 'useRef'],
        answerIndex: 1
      },
      {
        question: 'Komponent birinchi marta ekranga chiqqanda (mount) kodni ishga tushirish uchun useEffect qanday chaqiriladi?',
        questionRu: 'Как вызывается useEffect для запуска кода при первом рендере (mount) компонента?',
        questionEn: 'How is useEffect called to run code only on mount?',
        options: ['useEffect(() => {})', 'useEffect(() => {}, [])', 'useEffect(() => {}, [state])', 'useEffect(mount)'],
        answerIndex: 1
      },
      {
        question: 'Props va State o\'rtasidagi asosiy farq nima?',
        questionRu: 'В чем основная разница между Props и State?',
        questionEn: 'What is the main difference between Props and State?',
        options: [
          'Props tashqaridan uzatiladi va o\'zgarmasdir, State esa komponentning o\'ziga tegishli va o\'zgartirilishi mumkin.',
          'Props o\'zgartirilishi mumkin, State esa o\'zgarmasdir.',
          'Props faqat klass komponentlarda ishlatiladi, State esa faqat funksional komponentlarda.',
          'Hech qanday farqi yo\'q.'
        ],
        answerIndex: 0
      },
      {
        question: 'React-da virtual DOM nima vazifani bajaradi?',
        questionRu: 'Какую роль играет виртуальный DOM в React?',
        questionEn: 'What role does the virtual DOM play in React?',
        options: [
          'Saytning sahifasini to\'liq qayta yuklaydi.',
          'Faqat o\'zgargan qismlarni aniqlab, haqiqiy DOM-ni tez va samarali yangilaydi.',
          'CSS-ni yuklashga yordam beradi.',
          'Ma\'lumotlar bazasi bilan bog\'lanishni ta\'minlaydi.'
        ],
        answerIndex: 1
      },
      {
        question: 'JSX nima?',
        questionRu: 'Что такое JSX?',
        questionEn: 'What is JSX?',
        options: [
          'JavaScript ichida HTML yozish imkonini beruvchi sintaktik kengaytma.',
          'CSS o\'rniga ishlatiladigan til.',
          'Ma\'lumotlar bazasi formati.',
          'Faqat Node.js-da ishlaydigan dantur.'
        ],
        answerIndex: 0
      }
    ],
    coinsReward: 50
  },
  {
    id: 'js-async',
    title: 'JavaScript Asinxron Dasturlash',
    titleRu: 'Асинхронное программирование в JS',
    titleEn: 'JavaScript Async Quiz',
    description: 'Promises, async/await va Event Loop mavzularida bilimingizni sinang.',
    descriptionRu: 'Проверьте свои знания о Promises, async/await и Event Loop.',
    descriptionEn: 'Test your knowledge about Promises, async/await, and the Event Loop.',
    questions: [
      {
        question: 'Asinxron funksiyadan qaytgan qiymat har doim nima bo\'ladi?',
        questionRu: 'Что всегда возвращает асинхронная функция?',
        questionEn: 'What does an async function always return?',
        options: ['Object', 'Promise', 'Undefined', 'String'],
        answerIndex: 1
      },
      {
        question: 'Promise xatosini ushlab qolish uchun qaysi blok ishlatiladi?',
        questionRu: 'Какой метод используется для обработки ошибок в Promise?',
        questionEn: 'Which block/method is used to catch errors in a Promise?',
        options: ['.then()', '.finally()', '.catch()', '.resolve()'],
        answerIndex: 2
      },
      {
        question: 'setTimeout(() => console.log(1), 0); console.log(2); - konsolda nima chiqadi?',
        questionRu: 'Что выведется в консоль при выполнении: setTimeout(() => console.log(1), 0); console.log(2); ?',
        questionEn: 'What is the output of: setTimeout(() => console.log(1), 0); console.log(2); ?',
        options: ['1 keyin 2', '2 keyin 1', 'Faqat 2', 'Xatolik yuz beradi'],
        answerIndex: 1
      },
      {
        question: 'Promise holatlari qaysilar?',
        questionRu: 'Каковы возможные состояния Promise?',
        questionEn: 'What are the possible states of a Promise?',
        options: [
          'pending, fulfilled, rejected',
          'active, inactive, completed',
          'start, middle, end',
          'loading, success, error'
        ],
        answerIndex: 0
      },
      {
        question: 'Qaysi kalit so\'z asinxron operatsiya tugashini kutish uchun ishlatiladi?',
        questionRu: 'Какое ключевое слово используется для ожидания завершения асинхронной операции?',
        questionEn: 'Which keyword is used to wait for an asynchronous operation to complete?',
        options: ['wait', 'await', 'async', 'defer'],
        answerIndex: 1
      }
    ],
    coinsReward: 50
  }
];

function App() {
  const [lang, setLang] = useState(localStorage.getItem('lang') || 'uz');
  const t = (key) => translations[lang]?.[key] || translations['uz']?.[key] || key;

  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark');
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const navigate = useNavigate();
  const [role, setRole] = useState(null);
  const [token, setToken] = useState(sessionStorage.getItem('token'));
  const [user, setUser] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(!!sessionStorage.getItem('token'));

  // Settings State Variables
  const [personalName, setPersonalName] = useState('');
  const [personalEmail, setPersonalEmail] = useState('');
  const [personalPhone, setPersonalPhone] = useState('+998 90 123 45 67');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [settingsMessage, setSettingsMessage] = useState({ text: '', type: '' });
  const [selectedAvatar, setSelectedAvatar] = useState('🐐');

  const handleSelectAvatar = (emoji) => {
    setSelectedAvatar(emoji);
    if (user && user.username) {
      setStudents(prev => prev.map(s => {
        if (s.name && (s.name.toLowerCase() === user.username.toLowerCase() || (user.username.toLowerCase() === 'student' && s.id === 7))) {
          return { ...s, avatar: emoji };
        }
        return s;
      }));
    }
  };

  // Quiz State Variables
  const [currentQuiz, setCurrentQuiz] = useState(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [isQuizFinished, setIsQuizFinished] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  const [earnedCoinsVal, setEarnedCoinsVal] = useState(0);
  const [completedQuizzes, setCompletedQuizzes] = useState({});

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const [activeTab, setActiveTab] = useState('dashboard'); 
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  
  const [searchQuery, setSearchQuery] = useState('');
  
  const [isAddStudentModalOpen, setIsAddStudentModalOpen] = useState(false);
  const [newStudent, setNewStudent] = useState({ name: '', phone: '', email: '', password: '', group: '', course: '', attendance: 'Present', payment: 'Paid' });
  
  const [isAddTeacherModalOpen, setIsAddTeacherModalOpen] = useState(false);
  const [newTeacher, setNewTeacher] = useState({ name: '', subject: '', username: '', salary: '', experience: '', contact: '' });

  // Teacher Course & Group Management States
  const [selectedGroup, setSelectedGroup] = useState(null);
  const [selectedAdminGroup, setSelectedAdminGroup] = useState(null);
  const [attendanceList, setAttendanceList] = useState({});
  const [lessonsHistory, setLessonsHistory] = useState({
    'react-frontend': [
      { id: 1, title: 'Introduction to React & JSX', date: '15.05.2026', homework: 'Create a simple counter app' },
      { id: 2, title: 'State & Props Management', date: '18.05.2026', homework: 'Build a list/todo application' },
      { id: 3, title: 'Component Lifecycle & useEffect', date: '21.05.2026', homework: 'Fetch data from public API' },
    ],
    'ai-ml': [
      { id: 1, title: 'Intro to AI, Data Preprocessing', date: '16.05.2026', homework: 'Clean a dirty housing dataset' },
      { id: 2, title: 'Linear & Logistic Regression', date: '19.05.2026', homework: 'Implement simple regression in Python' },
      { id: 3, title: 'Logistic Regression & Classification', date: '22.05.2026', homework: 'Train classification model on iris dataset' },
    ]
  });
  const [newLessonTopic, setNewLessonTopic] = useState('');
  const [newLessonHomework, setNewLessonHomework] = useState('');
  const [groupToast, setGroupToast] = useState('');

  const [isEditTeacherModalOpen, setIsEditTeacherModalOpen] = useState(false);
  const [editingTeacher, setEditingTeacher] = useState(null);

  const [selectedUserDetails, setSelectedUserDetails] = useState(null);
  const [isUserDetailsModalOpen, setIsUserDetailsModalOpen] = useState(false);

  const [groups, setGroups] = useState([
    { id: 1, name: 'Frontend React B1', startTime: '14:00', endTime: '16:00', days: ['Du', 'Ch', 'Ju'], teacher: 'Anvar Toshpulatov', students: ['Jasur Bekov', 'Anvar Narzullayev', 'Shahzod Bekjonov', 'Dildora Karilova', 'Kamola Malikova', 'Sardor Alimov'] },
    { id: 2, name: 'AI & Machine Learning', startTime: '18:30', endTime: '20:30', days: ['Se', 'Pa', 'Sha'], teacher: 'Malika Rasulova', students: ['Zarina Aliyeva', 'Malika Toshpo\'latova', 'Jasur Husanov', 'Zafar Qodirov', 'Dilbar Salimova'] },
    { id: 3, name: 'Backend Node.js', startTime: '16:00', endTime: '18:00', days: ['Du', 'Ch', 'Ju'], teacher: 'Alisher Rustamov', students: ['Bobur Raximov', 'Sardor Kamolov', 'Nilufar Qosimova', 'Otabek Xasanov'] },
    { id: 4, name: 'Python Data Science', startTime: '10:00', endTime: '12:00', days: ['Se', 'Pa', 'Sha'], teacher: 'Dilnoza Karimova', students: ['Farrux Tursunov', 'Madina Ergasheva', 'Shoxrux Abdullayev', 'Gulnora Mirzayeva'] },
    { id: 5, name: 'UX/UI Design', startTime: '14:00', endTime: '16:00', days: ['Se', 'Pa', 'Sha'], teacher: 'Murod Aliyev', students: ['Laylo Karimova', 'Abbos Normatov', 'Sevara Xoliqova'] }
  ]);

  const [isAddGroupModalOpen, setIsAddGroupModalOpen] = useState(false);
  const [newGroup, setNewGroup] = useState({ name: '', startTime: '', endTime: '', days: '', teacher: '' });

  const [adminAttendanceList, setAdminAttendanceList] = useState({});
  const [adminGroupToast, setAdminGroupToast] = useState('');

  const [isEditGroupModalOpen, setIsEditGroupModalOpen] = useState(false);
  const [editingGroup, setEditingGroup] = useState(null);

  const [courses, setCourses] = useState([
    { id: 1, name: 'Frontend React B1', duration: '6 oy', price: '$200', studentsCount: 45, level: 'Beginner to Advanced' },
    { id: 2, name: 'AI & Machine Learning', duration: '8 oy', price: '$400', studentsCount: 25, level: 'Advanced' },
    { id: 3, name: 'Backend Node.js', duration: '6 oy', price: '$250', studentsCount: 30, level: 'Intermediate' },
    { id: 4, name: 'Python Data Science', duration: '7 oy', price: '$350', studentsCount: 20, level: 'Intermediate' },
    { id: 5, name: 'UX/UI Design', duration: '4 oy', price: '$150', studentsCount: 35, level: 'Beginner' }
  ]);

  const [isAddCourseModalOpen, setIsAddCourseModalOpen] = useState(false);
  const [newCourse, setNewCourse] = useState({ name: '', duration: '', price: '', level: '' });

  const [teachers, setTeachers] = useState([
    { id: 1, name: 'Anvar Toshpulatov', subject: 'Frontend Expert', username: 'anvar', status: 'active' },
    { id: 2, name: 'Malika Rasulova', subject: 'AI Researcher', username: 'malika', status: 'active' },
    { id: 3, name: 'Muhammad Ali', subject: 'Backend Node.js', username: 'muhammad', status: 'active' },
    { id: 4, name: 'Nozila Karimova', subject: 'UX/UI Design', username: 'nozila', status: 'active' },
    { id: 5, name: 'Javohir Rustamov', subject: 'Python Data Science', username: 'javohir', status: 'active' },
    { id: 6, name: 'Shahnoza Aliyeva', subject: 'IT English', username: 'shahnoza', status: 'active' },
    { id: 7, name: 'Bobur Mirzayev', subject: 'Mobile Development', username: 'bobur', status: 'active' }
  ]);

  const handleEditTeacher = (teacher) => {
    setEditingTeacher(teacher);
    setIsEditTeacherModalOpen(true);
  };

  const handleDeleteTeacher = (id) => {
    if (window.confirm(t('confirmDeleteTeacher'))) {
      setTeachers(teachers.filter(t => t.id !== id));
    }
  };

  const handleViewDetails = (user, type) => {
    setSelectedUserDetails({ ...user, roleType: type });
    setIsUserDetailsModalOpen(true);
  };

  const [chatMessages, setChatMessages] = useState([
    { id: 1, sender: 'ai', text: '' }
  ]);
  const [chatInput, setChatInput] = useState('');

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    
    const newUserMsg = { id: Date.now(), sender: 'user', text: chatInput };
    setChatMessages(prev => [...prev, newUserMsg]);
    setChatInput('');
    
    // Simulate AI response
    setTimeout(() => {
        let aiResponseText = t('chatResponseDefault');
        const lowerInput = newUserMsg.text.toLowerCase();
        
        if (lowerInput.includes('natija') || lowerInput.includes('statistika') || lowerInput.includes('result') || lowerInput.includes('статистик')) {
             aiResponseText = t('chatResponseStats');
        } else if (lowerInput.includes('salom') || lowerInput.includes('hello') || lowerInput.includes('привет')) {
             aiResponseText = t('chatResponseHello');
        } else if (lowerInput.includes('qancha') || lowerInput.includes('nechta') || lowerInput.includes('how many') || lowerInput.includes('сколько')) {
             aiResponseText = t('chatResponseCount');
        } else if (
             lowerInput.includes("zo'r") || lowerInput.includes('yaxshi') || lowerInput.includes('rahmat') || 
             lowerInput.includes('good') || lowerInput.includes('great') || lowerInput.includes('thank') || 
             lowerInput.includes('хорош') || lowerInput.includes('спасибо')
        ) {
             aiResponseText = t('chatResponseThanks');
        }
        
        setChatMessages(prev => [...prev, { id: Date.now() + 1, sender: 'ai', text: aiResponseText }]);
    }, 1000);
  };

   const [students, setStudents] = useState([
    { id: 1, name: 'Jasur Bekov', group: 'Frontend React B1', phone: '+998901234567', score: 95, coins: 150, avatar: '⚽' },
    { id: 2, name: 'Zarina Aliyeva', group: 'AI & Machine Learning', phone: '+998909876543', score: 88, coins: 120, avatar: '🐼' },
    { id: 3, name: 'Anvar Narzullayev', group: 'Frontend React B1', phone: '+998901112233', score: 92, coins: 95, avatar: '🧙‍♂️' },
    { id: 4, name: 'Shahzod Bekjonov', group: 'Frontend React B1', phone: '+998904445566', score: 85, coins: 80, avatar: '🚀' },
    { id: 5, name: 'Kamola Malikova', group: 'Frontend React B1', phone: '+998907778899', score: 90, coins: 70, avatar: '🦊' },
    { id: 6, name: 'Sardor Alimov', group: 'Frontend React B1', phone: '+998901239999', score: 78, coins: 50, avatar: '🔥' },
    { id: 7, name: 'Sardor Soipov', group: 'Frontend React B1', phone: '+998901110000', score: 85, coins: 65, avatar: '🐐' },
    { id: 8, name: 'Jasur Husanov', group: 'AI & Machine Learning', phone: '+998901234455', score: 91, coins: 110, avatar: '⚡' },
    { id: 9, name: 'Zafar Qodirov', group: 'AI & Machine Learning', phone: '+998905556677', score: 84, coins: 75, avatar: '🤖' }
  ]);

  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: 1, type: 'absent', studentId: 1, message: "Jasur Bekov 3 darsdan beri kelmayapti" },
    { id: 2, type: 'test_reminder', message: "Siz test ishlamadingiz! Iltimos, testni topshiring." },
    { id: 3, type: 'attendance_reminder', message: "Siz davomat qilmadingiz!" }
  ]);

  const handleFreezeStudent = (studentId, notifId) => {
    setStudents(students.map(s => s.id === studentId ? { ...s, status: 'frozen' } : s));
    setNotifications(notifications.filter(n => n.id !== notifId));
  };

  useEffect(() => {
    if (user && user.username) {
      if (user.role === 'student') {
        const found = students.find(s => s.name && (s.name.toLowerCase() === user.username.toLowerCase() || (user.username.toLowerCase() === 'student' && s.id === 7)));
        if (found) {
          setPersonalName(found.name);
          setPersonalEmail(user.email || `${user.username.toLowerCase()}@nexus.edu`);
          setPersonalPhone(found.phone);
          setSelectedAvatar(found.avatar || '🐐');
          return;
        }
      }
      const capitalized = user.username ? user.username.charAt(0).toUpperCase() + user.username.slice(1) : '';
      setPersonalName(capitalized);
      setPersonalEmail(user.email || `${user.username.toLowerCase()}@nexus.edu`);
    }
  }, [user, students]);

  useEffect(() => {
    if (token) checkAuth();
    else setCheckingAuth(false);
  }, [token]);

  const checkAuth = async () => {
    try {
      const res = await axios.get(`${API_URL}/me`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setUser(res.data);
      if (window.location.pathname === '/' || window.location.pathname === '/auth') {
        navigate('/dashboard');
      }
    } catch (err) {
      sessionStorage.removeItem('token');
      setToken(null);
      setUser(null);
      navigate('/');
    } finally {
      setCheckingAuth(false);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem('token');
    setToken(null);
    setUser(null);
    setRole(null);
    navigate('/');
  };

  if (checkingAuth) {
    return (
      <div className="container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <Loader2 className="animate-spin" size={48} color="var(--primary)" />
      </div>
    );
  }

  const renderDashboard = () => {
    if (!user) return <Navigate to="/" />;
    const filteredNotifications = notifications.filter(notif => {
      if (user.role === 'student') return notif.type === 'test_reminder';
      if (user.role === 'teacher') return notif.type === 'attendance_reminder' || notif.type === 'absent';
      return notif.type === 'absent';
    });
    return (
      <div className="admin-layout">
        <aside className={`sidebar ${isSidebarOpen ? 'open' : ''}`}>
          <div className="sidebar-header">
            <BrainCircuit size={28} color="var(--primary)" />
            <span className="logo-text">NEXUS</span>
          </div>
          
          <nav className="sidebar-nav">
            {user.role === 'admin' && (
              <>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.5rem', paddingLeft: '1.5rem' }}>{t('navMain')}</div>
                <button className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`} onClick={() => setActiveTab('dashboard')}><LayoutDashboard size={18} /> <span>{t('navDashboard')}</span></button>
                <button className={`nav-item ${activeTab === 'analytics' ? 'active' : ''}`} onClick={() => setActiveTab('analytics')}><Activity size={18} /> <span>{t('navAnalytics')}</span></button>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.5rem', marginTop: '1.5rem', paddingLeft: '1.5rem' }}>{t('navManagement')}</div>
                <button className={`nav-item ${activeTab === 'students' ? 'active' : ''}`} onClick={() => setActiveTab('students')}><GraduationCap size={18} /> <span>{t('navStudents')}</span></button>
                <button className={`nav-item ${activeTab === 'teachers' ? 'active' : ''}`} onClick={() => setActiveTab('teachers')}><User size={18} /> <span>{t('navTeachers')}</span></button>
                <button className={`nav-item ${activeTab === 'groups' ? 'active' : ''}`} onClick={() => setActiveTab('groups')}><Users size={18} /> <span>{t('navGroups')}</span></button>
                <button className={`nav-item ${activeTab === 'courses' ? 'active' : ''}`} onClick={() => setActiveTab('courses')}><BookOpen size={18} /> <span>{t('navCourses')}</span></button>
                <button className={`nav-item ${activeTab === 'payments' ? 'active' : ''}`} onClick={() => setActiveTab('payments')}><CreditCard size={18} /> <span>{t('navPayments')}</span></button>
              </>
            )}
            {user.role === 'teacher' && (
              <>
                <button className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`} onClick={() => setActiveTab('dashboard')}><LayoutDashboard size={18} /> <span>{t('navTeacherDashboard')}</span></button>
                <button className={`nav-item ${activeTab === 'my-courses' ? 'active' : ''}`} onClick={() => setActiveTab('my-courses')}><BookOpen size={18} /> <span>{t('navTeacherCourses')}</span></button>
                <button className={`nav-item ${activeTab === 'teacher-finance' ? 'active' : ''}`} onClick={() => setActiveTab('teacher-finance')}><CreditCard size={18} /> <span>{t('navTeacherFinance')}</span></button>
                <button className={`nav-item ${activeTab === 'ai-assistant' ? 'active' : ''}`} onClick={() => setActiveTab('ai-assistant')}><BrainCircuit size={18} /> <span>{t('navTeacherAi')}</span></button>
              </>
            )}
            {user.role === 'student' && (
              <>
                <button className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`} onClick={() => setActiveTab('dashboard')}><LayoutDashboard size={18} /> <span>{t('navStudentDashboard')}</span></button>
                <button className={`nav-item ${activeTab === 'learning' ? 'active' : ''}`} onClick={() => setActiveTab('learning')}><Target size={18} /> <span>{t('navStudentLearning')}</span></button>
              </>
            )}
            
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.5rem', marginTop: '1.5rem', paddingLeft: '1.5rem' }}>{t('navSystem')}</div>
            <button className={`nav-item ${activeTab === 'settings' ? 'active' : ''}`} onClick={() => setActiveTab('settings')}><Settings size={18} /> <span>{t('navSettings')}</span></button>
          </nav>

          <div className="sidebar-footer">
            <button className="nav-item logout" onClick={handleLogout}>
              <LogOut size={18} /> <span>{t('navLogout')}</span>
            </button>
          </div>
        </aside>

        <main className="main-container">
          <header className="admin-header">
            <div className="header-left">
              <button className="menu-toggle" onClick={() => setIsSidebarOpen(!isSidebarOpen)}><Menu size={20} /></button>
              <div className="search-wrapper">
                <Search size={16} color="var(--text-muted)" />
                <input type="text" placeholder={t('globalSearchPlace')} className="search-input" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />
              </div>
            </div>
            <div className="header-right">
              <div className="header-actions">
                <select 
                  value={lang} 
                  onChange={(e) => {
                    setLang(e.target.value);
                    localStorage.setItem('lang', e.target.value);
                  }}
                  className="premium-select"
                >
                  <option value="uz" style={{ background: 'var(--bg-card)' }}>UZ</option>
                  <option value="ru" style={{ background: 'var(--bg-card)' }}>RU</option>
                  <option value="en" style={{ background: 'var(--bg-card)' }}>EN</option>
                </select>
                <button className="premium-icon-btn fire-active"><Flame size={18} /></button>
                <div style={{ position: 'relative' }}>
                  <button className="premium-icon-btn" onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}>
                    <Bell size={18} />
                    {filteredNotifications.length > 0 && <span className="premium-badge">{filteredNotifications.length}</span>}
                  </button>
                  {isNotificationsOpen && (
                    <div className="glass-card fade-in" style={{ position: 'absolute', top: '120%', right: 0, width: '320px', zIndex: 100, padding: '1rem', border: '1px solid var(--glass-border)' }}>
                      <h4 style={{ marginBottom: '1rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.5rem' }}>{t('notificationsTitle')}</h4>
                      {filteredNotifications.map(notif => (
                        <div 
                          key={notif.id} 
                          className={notif.type === 'test_reminder' || notif.type === 'attendance_reminder' ? 'notif-item-interactive' : ''}
                          style={{ 
                            marginBottom: '1rem', 
                            padding: '1rem', 
                            background: 'rgba(255,255,255,0.05)', 
                            borderRadius: '12px',
                            border: '1px solid transparent'
                          }}
                          onClick={() => {
                            if (notif.type === 'test_reminder') {
                              setActiveTab('learning');
                              setIsNotificationsOpen(false);
                            }
                            if (notif.type === 'attendance_reminder') {
                              setActiveTab('my-courses');
                              setIsNotificationsOpen(false);
                            }
                          }}
                        >
                          <p style={{ fontSize: '0.9rem', marginBottom: notif.type === 'absent' ? '0.8rem' : '0', lineHeight: '1.4' }}>
                            {notif.type === 'test_reminder' 
                              ? t('testNotSolved') 
                              : notif.type === 'attendance_reminder' 
                                ? t('attendanceReminderNotDone') 
                                : notif.message}
                          </p>
                          {notif.type === 'absent' && (
                            <button 
                              className="btn" 
                              style={{ padding: '0.5rem 1rem', fontSize: '0.85rem', background: 'var(--warning)', color: '#000', margin: 0, boxShadow: '0 4px 15px rgba(245, 158, 11, 0.3)' }}
                              onClick={(e) => {
                                e.stopPropagation();
                                handleFreezeStudent(notif.studentId, notif.id);
                                setIsNotificationsOpen(false);
                              }}
                            >
                              {t('freezeStudentBtn')}
                            </button>
                          )}
                        </div>
                      ))}
                      {filteredNotifications.length === 0 && <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', textAlign: 'center', padding: '1rem 0' }}>{t('noNotifications')}</p>}
                    </div>
                  )}
                </div>
              </div>
              <div className="header-profile">
                <div className="user-info" style={{ alignItems: 'flex-end' }}>
                  <span className="username" style={{ textTransform: 'capitalize' }}>
                    {user?.role === 'student' && user?.username
                      ? (students.find(s => s.name && (s.name.toLowerCase() === user.username.toLowerCase() || (user.username.toLowerCase() === 'student' && s.id === 7)))?.name || user.username)
                      : (user?.username || '')
                    }
                  </span>
                  <span className="user-role">{user?.role === 'admin' ? t('adminRole') : user?.role === 'teacher' ? t('teacherRole') : t('studentRole')}</span>
                </div>
                <div className="avatar" style={{ fontSize: '1.4rem', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)' }}>
                  {user?.role === 'student' && user?.username
                    ? (students.find(s => s.name && (s.name.toLowerCase() === user.username.toLowerCase() || (user.username.toLowerCase() === 'student' && s.id === 7)))?.avatar || students.find(s => s.name && (s.name.toLowerCase() === user.username.toLowerCase() || (user.username.toLowerCase() === 'student' && s.id === 7)))?.name?.[0]?.toUpperCase() || user.username?.[0]?.toUpperCase() || '👤')
                    : (user?.username?.[0]?.toUpperCase() || '👤')
                  }
                </div>
              </div>
            </div>
          </header>

          <div className="content-area fade-in">
            {/* ADMIN DASHBOARD */}
            {activeTab === 'dashboard' && user.role === 'admin' && (
              <div>
                <div className="section-header">
                  <div>
                    <h2 className="section-title">{t('adminOverview')}</h2>
                    <p className="section-subtitle">{t('adminOverviewSub')}</p>
                  </div>
                  <button className="btn-add"><Download size={16} /> {t('downloadReport')}</button>
                </div>

                <div className="stats-grid">
                  <div className="glass-card stat-card">
                    <div className="stat-header">
                      <div className="stat-info">
                        <span className="stat-val">1,284</span>
                        <span className="stat-label">{t('statActiveStudents')}</span>
                      </div>
                      <div className="stat-icon-wrapper blue"><Users size={24} /></div>
                    </div>
                    <div className="stat-trend up"><TrendingUp size={14} /> +12% {t('statTrendPastMonth')}</div>
                  </div>
                  <div className="glass-card stat-card">
                    <div className="stat-header">
                      <div className="stat-info">
                        <span className="stat-val">$48,250</span>
                        <span className="stat-label">{t('statMonthlyRevenue')}</span>
                      </div>
                      <div className="stat-icon-wrapper green"><CreditCard size={24} /></div>
                    </div>
                    <div className="stat-trend up"><TrendingUp size={14} /> +8.4% {t('statTrendPastMonth')}</div>
                  </div>
                  <div className="glass-card stat-card">
                    <div className="stat-header">
                      <div className="stat-info">
                        <span className="stat-val">42</span>
                        <span className="stat-label">{t('statActiveCourses')}</span>
                      </div>
                      <div className="stat-icon-wrapper purple"><BookOpen size={24} /></div>
                    </div>
                    <div className="stat-trend up"><TrendingUp size={14} /> 3 {t('statTrendNewCourses')}</div>
                  </div>
                  <div className="glass-card stat-card" style={{ border: '1px solid var(--accent)' }}>
                    <div className="stat-header">
                      <div className="stat-info">
                        <span className="stat-val">98.5%</span>
                        <span className="stat-label">{t('statSystemHealth')}</span>
                      </div>
                      <div className="stat-icon-wrapper cyan"><Activity size={24} /></div>
                    </div>
                    <div className="stat-trend" style={{ color: 'var(--accent)' }}><BrainCircuit size={14} /> {t('statTrendNormal')}</div>
                  </div>
                </div>

                <div className="charts-grid">
                  <div className="glass-card chart-card">
                    <div className="chart-header">
                      <h4><Activity size={18} /> {t('chartFinancialGrowth')}</h4>
                      <select className="form-input" style={{ width: 'auto', padding: '0.4rem 1rem' }}>
                        <option>{t('chartThisYear')}</option>
                        <option>{t('chartLastYear')}</option>
                      </select>
                    </div>
                    <div className="chart-visual">
                      <div className="bar-chart-container">
                        {[{v: 40, l: t('jan')}, {v: 60, l: t('feb')}, {v: 45, l: t('mar')}, {v: 80, l: t('apr')}, {v: 65, l: t('may')}, {v: 95, l: t('jun')}].map((item, i) => (
                          <div key={i} className="bar-col">
                            <div className="bar-track" style={{ height: '100%' }}>
                              <div className="bar-fill" style={{ height: `${item.v}%` }} data-val={`$${item.v}k`}></div>
                            </div>
                            <span className="bar-label">{item.l}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="glass-card chart-card">
                    <div className="chart-header">
                      <h4><BrainCircuit size={18} /> {t('chartAiInsights')}</h4>
                    </div>
                    <div className="activity-list">
                      <div className="activity-item">
                        <div className="activity-icon purple"><CreditCard size={20} /></div>
                        <div className="activity-details">
                          <div className="activity-title">{t('aiNotifPayment')}: $1,200</div>
                          <div className="activity-time">2 {t('timeMinAgo')} • {t('aiNotifSecurityPassed')}</div>
                        </div>
                      </div>
                      <div className="activity-item">
                        <div className="activity-icon blue"><User size={20} /></div>
                        <div className="activity-details">
                          <div className="activity-title">{t('aiNotifTeacherReg')}</div>
                          <div className="activity-time">1 {t('timeHourAgo')} • Rustamov Alisher</div>
                        </div>
                      </div>
                      <div className="activity-item">
                        <div className="activity-icon green"><GraduationCap size={20} /></div>
                        <div className="activity-details">
                          <div className="activity-title">Frontend React B1 {t('aiNotifCourseCompleted')}</div>
                          <div className="activity-time">{t('timeYesterday')} • {t('aiNotifAvgScore')}: 88%</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TEACHER DASHBOARD */}
            {activeTab === 'dashboard' && user.role === 'teacher' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                <div className="section-header">
                  <div>
                    <h2 className="section-title" style={{ textTransform: 'capitalize' }}>{t('welcomeTeacher')}, {user.username}!</h2>
                    <p className="section-subtitle">{t('welcomeTeacherSub')}</p>
                  </div>
                </div>

                {/* Stats Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem' }}>
                  <div className="glass-card stat-card">
                    <div className="stat-header">
                      <div className="stat-info">
                        <span className="stat-val">3 {lang === 'uz' ? 'ta' : lang === 'ru' ? 'группы' : 'groups'}</span>
                        <span className="stat-label">{t('activeGroupsCount')}</span>
                      </div>
                      <div className="stat-icon-wrapper blue"><Users size={24} /></div>
                    </div>
                    <div className="stat-trend" style={{ color: 'var(--text-muted)' }}>45 {t('activeStudentsCount')}</div>
                  </div>

                  <div className="glass-card stat-card">
                    <div className="stat-header">
                      <div className="stat-info">
                        <span className="stat-val">2 {t('lessonsWord')}</span>
                        <span className="stat-label">{t('todayLessonsCount')}</span>
                      </div>
                      <div className="stat-icon-wrapper green"><Clock size={24} /></div>
                    </div>
                    <div className="stat-trend up">{t('todayLessonsTime')}</div>
                  </div>

                  <div className="glass-card stat-card">
                    <div className="stat-header">
                      <div className="stat-info">
                        <span className="stat-val">95%</span>
                        <span className="stat-label">{t('avgAttendance')}</span>
                      </div>
                      <div className="stat-icon-wrapper purple"><Activity size={24} /></div>
                    </div>
                    <div className="stat-trend up">+3% {t('trendPastWeek')}</div>
                  </div>

                  <div className="glass-card stat-card">
                    <div className="stat-header">
                      <div className="stat-info">
                        <span className="stat-val">4.9 / 5.0</span>
                        <span className="stat-label">{t('pedagogicalRating')}</span>
                      </div>
                      <div className="stat-icon-wrapper cyan"><Award size={24} /></div>
                    </div>
                    <div className="stat-trend" style={{ color: 'var(--success)' }}>{t('ratingHighest')}</div>
                  </div>
                </div>

                {/* Main 2-column Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '2rem' }}>
                  {/* Today's Schedule */}
                  <div className="glass-card" style={{ padding: '2rem' }}>
                    <h3 style={{ fontSize: '1.2rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <Clock size={20} color="var(--primary)" /> {t('todaySchedule')}
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                      <div style={{ padding: '1.2rem', background: 'rgba(16, 185, 129, 0.04)', borderRadius: '16px', border: '1px solid rgba(16, 185, 129, 0.15)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '0.3rem' }}>
                            <span style={{ padding: '0.2rem 0.6rem', background: 'var(--primary)', color: 'white', borderRadius: '12px', fontSize: '0.75rem', fontWeight: '700' }}>14:00 - 15:30</span>
                            <h4 style={{ fontSize: '1.05rem', margin: 0, fontWeight: '700' }}>React Frontend</h4>
                          </div>
                          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{t('lessonTopic')}: Context API va Shaxsiy Hooklar (Custom Hooks)</span>
                        </div>
                        <span style={{ padding: '0.3rem 0.8rem', background: 'rgba(16, 185, 129, 0.1)', color: 'var(--success)', borderRadius: '20px', fontSize: '0.8rem', fontWeight: '600' }}>{t('lessonSoon')}</span>
                      </div>

                      <div style={{ padding: '1.2rem', background: 'rgba(255,255,255,0.02)', borderRadius: '16px', border: '1px solid var(--glass-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '0.3rem' }}>
                            <span style={{ padding: '0.2rem 0.6rem', background: 'rgba(255,255,255,0.1)', color: 'var(--text-muted)', borderRadius: '12px', fontSize: '0.75rem', fontWeight: '700' }}>18:30 - 20:00</span>
                            <h4 style={{ fontSize: '1.05rem', margin: 0, fontWeight: '700' }}>AI & Machine Learning</h4>
                          </div>
                          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{t('lessonTopic')}: Supervised Learning & Regressiya modellari</span>
                        </div>
                        <span style={{ padding: '0.3rem 0.8rem', background: 'rgba(255,255,255,0.05)', color: 'var(--text-muted)', borderRadius: '20px', fontSize: '0.8rem', fontWeight: '600' }}>{t('lessonPending')}</span>
                      </div>
                    </div>
                  </div>

                  {/* AI insights & Center Announcements */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div className="glass-card" style={{ padding: '1.5rem', border: '1px solid var(--primary)', position: 'relative', overflow: 'hidden' }}>
                      <div style={{ position: 'absolute', top: '-20px', right: '-20px', width: '80px', height: '80px', background: 'radial-gradient(circle, rgba(16, 185, 129, 0.2) 0%, transparent 70%)' }}></div>
                      <h4 style={{ fontSize: '1.1rem', marginBottom: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: '700' }}>
                        <BrainCircuit size={18} color="var(--primary)" /> {t('aiAssistantTitle')}
                      </h4>
                      <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: '1.6', margin: 0 }}>
                        {t('aiAssistantTip')}
                      </p>
                    </div>

                    <div className="glass-card" style={{ padding: '1.5rem' }}>
                      <h4 style={{ fontSize: '1.1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: '700' }}>
                        <Bell size={18} color="var(--accent)" /> {t('systemNewsTitle')}
                      </h4>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                        <div style={{ fontSize: '0.85rem', paddingBottom: '0.8rem', borderBottom: '1px solid var(--glass-border)' }}>
                          <span style={{ color: 'var(--text-muted)', display: 'block', marginBottom: '0.2rem', fontSize: '0.75rem' }}>{t('newsSeminarDate')}</span>
                          <span style={{ fontWeight: '600' }}>{t('newsSeminar')}</span>
                        </div>
                        <div style={{ fontSize: '0.85rem' }}>
                          <span style={{ color: 'var(--text-muted)', display: 'block', marginBottom: '0.2rem', fontSize: '0.75rem' }}>{t('newsLmsDate')}</span>
                          <span style={{ fontWeight: '600' }}>{t('newsLmsRelease')}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* My Active Groups list */}
                <div className="glass-card" style={{ padding: '2rem' }}>
                  <h3 style={{ fontSize: '1.2rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Users size={20} color="var(--primary)" /> {t('myGroupsList')}
                  </h3>
                  <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                      <thead>
                        <tr style={{ borderBottom: '1px solid var(--glass-border)' }}>
                          <th style={{ padding: '1rem 0.5rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>{t('tableGroupName')}</th>
                          <th style={{ padding: '1rem 0.5rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>{t('tableLessonDays')}</th>
                          <th style={{ padding: '1rem 0.5rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>{t('tableStudents')}</th>
                          <th style={{ padding: '1rem 0.5rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>{t('tableAvgAttendance')}</th>
                          <th style={{ padding: '1rem 0.5rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>{t('tableDuration')}</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.03)' }}>
                          <td style={{ padding: '1.2rem 0.5rem', fontWeight: '600' }}>React Frontend</td>
                          <td style={{ padding: '1.2rem 0.5rem' }}><span className="day-tag">{t('daysMonWedFri')}</span></td>
                          <td style={{ padding: '1.2rem 0.5rem' }}>18 {t('activeStudentsCount')}</td>
                          <td style={{ padding: '1.2rem 0.5rem', color: 'var(--success)', fontWeight: '600' }}>94%</td>
                          <td style={{ padding: '1.2rem 0.5rem', color: 'var(--text-muted)' }}>{t('progressReact')}</td>
                        </tr>
                        <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.03)' }}>
                          <td style={{ padding: '1.2rem 0.5rem', fontWeight: '600' }}>AI & Machine Learning</td>
                          <td style={{ padding: '1.2rem 0.5rem' }}><span className="day-tag">{t('daysTueThuSat')}</span></td>
                          <td style={{ padding: '1.2rem 0.5rem' }}>12 {t('activeStudentsCount')}</td>
                          <td style={{ padding: '1.2rem 0.5rem', color: 'var(--success)', fontWeight: '600' }}>96%</td>
                          <td style={{ padding: '1.2rem 0.5rem', color: 'var(--text-muted)' }}>{t('progressAi')}</td>
                        </tr>
                        <tr>
                          <td style={{ padding: '1.2rem 0.5rem', fontWeight: '600' }}>Python Boot Camp</td>
                          <td style={{ padding: '1.2rem 0.5rem' }}><span className="day-tag">{t('daysMonWedFri')}</span></td>
                          <td style={{ padding: '1.2rem 0.5rem' }}>15 {t('activeStudentsCount')}</td>
                          <td style={{ padding: '1.2rem 0.5rem', color: 'var(--success)', fontWeight: '600' }}>92%</td>
                          <td style={{ padding: '1.2rem 0.5rem', color: 'var(--text-muted)' }}>{t('progressPython')}</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* STUDENT DASHBOARD */}
            {activeTab === 'dashboard' && user.role === 'student' && (() => {
              const currentStudent = students.find(s => s.name && user?.username && (s.name.toLowerCase() === user.username.toLowerCase() || (user.username.toLowerCase() === 'student' && s.id === 7))) || { name: user?.username || 'Talaba', group: 'Frontend React B1', coins: 65, score: 85 };
              const sortedStudentsForLeaderboard = [...students].sort((a, b) => (b.coins || 0) - (a.coins || 0)).slice(0, 5);
              return (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                  <div className="section-header">
                    <div>
                      <h2 className="section-title" style={{ textTransform: 'capitalize' }}>{t('welcomeTeacher')}, {currentStudent.name}!</h2>
                      <p className="section-subtitle">{t('studentPanelDesc')}</p>
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', alignItems: 'start' }}>
                    {/* Student Info Card */}
                    <div className="glass-card" style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem', position: 'relative', overflow: 'hidden' }}>
                      <div style={{ position: 'absolute', top: '-50px', right: '-50px', width: '200px', height: '200px', background: 'radial-gradient(circle, rgba(124, 58, 237, 0.15) 0%, transparent 70%)', pointerEvents: 'none' }}></div>
                      
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                        <div className="avatar" style={{ width: '70px', height: '70px', fontSize: '2rem', background: 'linear-gradient(135deg, var(--primary), var(--secondary))', boxShadow: 'var(--glow-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          {currentStudent.avatar || (currentStudent.name ? currentStudent.name[0]?.toUpperCase() : '👤')}
                        </div>
                        <div>
                          <h3 style={{ fontSize: '1.5rem', margin: 0, fontWeight: '700' }}>{currentStudent.name}</h3>
                          <span style={{ fontSize: '0.9rem', color: 'var(--accent)', fontWeight: '600' }}>{currentStudent.group}</span>
                        </div>
                      </div>

                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginTop: '1rem' }}>
                        {/* Coins Balance Card */}
                        <div style={{ padding: '1.2rem', background: 'rgba(255, 140, 0, 0.06)', border: '1px solid rgba(255, 140, 0, 0.2)', borderRadius: '16px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                          <Coins size={28} color="#ff8c00" style={{ filter: 'drop-shadow(0 0 8px rgba(255, 140, 0, 0.4))' }} />
                          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{t('coinsBalance')}</span>
                          <span style={{ fontSize: '1.8rem', fontWeight: '800', color: '#ff8c00' }}>{currentStudent.coins || 0}</span>
                        </div>

                        {/* Rating Card */}
                        <div style={{ padding: '1.2rem', background: 'rgba(16, 185, 129, 0.06)', border: '1px solid rgba(16, 185, 129, 0.2)', borderRadius: '16px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                          <Award size={28} color="var(--success)" style={{ filter: 'drop-shadow(0 0 8px rgba(16, 185, 129, 0.4))' }} />
                          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{t('tableRating')}</span>
                          <span style={{ fontSize: '1.8rem', fontWeight: '800', color: 'var(--success)' }}>{currentStudent.score || 0}%</span>
                        </div>
                      </div>

                      <div style={{ marginTop: '1rem', borderTop: '1px solid var(--glass-border)', paddingTop: '1.5rem' }}>
                        <h4 style={{ fontSize: '1.1rem', marginBottom: '1rem', fontWeight: '600' }}>{t('tAiPersonalAdvice')}</h4>
                        <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: '1.6', margin: 0 }}>
                          💡 <strong>Nexus AI:</strong> {lang === 'uz' ? 'Siz darslarni juda yaxshi o\'zlashtirmoqdasiz! Qo\'shimcha tangalar yutish uchun "Testlar" bo\'limiga o\'tib, testlarni ishlashingizni tavsiya qilamiz.' : lang === 'ru' ? 'Вы отлично осваиваете уроки! Рекомендуем перейти в "Тесты" и пройти тесты, чтобы заработать дополнительные монеты.' : 'You are mastering the lessons very well! We recommend going to the "Tests" and taking tests to earn extra coins.'}
                        </p>
                      </div>
                    </div>

                    {/* Leaderboard widget */}
                    <div className="glass-card" style={{ padding: '2rem' }}>
                      <h3 style={{ fontSize: '1.3rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.8rem', fontWeight: '700' }}>
                        <Award size={22} color="var(--primary)" /> {t('studentLeaderboard')}
                      </h3>
                      
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {sortedStudentsForLeaderboard.map((student, index) => {
                          const rank = index + 1;
                          const isCurrentUser = student.name && user?.username && (student.name.toLowerCase() === user.username.toLowerCase() || (user.username.toLowerCase() === 'student' && student.id === 7));
                          
                          // Style based on rank
                          let rankBadgeBg = 'rgba(255,255,255,0.05)';
                          let rankColor = 'var(--text-muted)';
                          let rankIcon = null;

                          if (rank === 1) {
                            rankBadgeBg = 'linear-gradient(135deg, #ffd700, #ff8c00)';
                            rankColor = '#000';
                            rankIcon = '👑';
                          } else if (rank === 2) {
                            rankBadgeBg = 'linear-gradient(135deg, #c0c0c0, #a9a9a9)';
                            rankColor = '#000';
                          } else if (rank === 3) {
                            rankBadgeBg = 'linear-gradient(135deg, #cd7f32, #8b4513)';
                            rankColor = '#fff';
                          }

                          return (
                            <div 
                              key={student.id} 
                              style={{ 
                                padding: '1rem 1.2rem', 
                                background: isCurrentUser ? 'rgba(124, 58, 237, 0.08)' : 'rgba(255, 255, 255, 0.02)', 
                                border: `1px solid ${isCurrentUser ? 'rgba(124, 58, 237, 0.3)' : 'var(--glass-border)'}`, 
                                borderRadius: '16px',
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                transition: 'all 0.3s ease',
                                transform: isCurrentUser ? 'scale(1.02)' : 'none',
                                boxShadow: isCurrentUser ? '0 4px 15px rgba(124, 58, 237, 0.15)' : 'none'
                              }}
                            >
                              <div style={{ display: 'flex', alignItems: 'center', gap: '1.2rem' }}>
                                <div style={{ 
                                  width: '32px', 
                                  height: '32px', 
                                  borderRadius: '50%', 
                                  background: rankBadgeBg, 
                                  color: rankColor, 
                                  display: 'flex', 
                                  alignItems: 'center', 
                                  justifyContent: 'center',
                                  fontWeight: '800',
                                  fontSize: '0.9rem',
                                  boxShadow: rank <= 3 ? '0 2px 8px rgba(0,0,0,0.2)' : 'none'
                                }}>
                                  {rankIcon || rank}
                                </div>
                                <div className="avatar" style={{ width: '36px', height: '36px', fontSize: '1.1rem', margin: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                  {student.avatar || student.name[0]}
                                </div>
                                <div>
                                  <span style={{ fontWeight: '700', display: 'block', fontSize: '0.95rem' }}>
                                    {student.name} {isCurrentUser && <span style={{ fontSize: '0.75rem', background: 'var(--primary)', color: 'white', padding: '0.1rem 0.4rem', borderRadius: '8px', marginLeft: '0.4rem' }}>Siz</span>}
                                  </span>
                                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{student.group}</span>
                                </div>
                              </div>

                              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <Coins size={16} color="#ff8c00" />
                                <span style={{ fontWeight: '800', color: '#ff8c00', fontSize: '1.05rem' }}>{student.coins || 0}</span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })()}

            {/* STUDENTS SECTION PLACEHOLDER */}
            {activeTab === 'students' && (
              <div>
                <div className="section-header">
                  <div>
                    <h2 className="section-title">{t('studentsManagement')}</h2>
                    <p className="section-subtitle">{t('studentsSub')}</p>
                  </div>
                  <button className="btn-add" onClick={() => setIsAddStudentModalOpen(true)}><PlusCircle size={18} /> {t('btnNewStudent')}</button>
                </div>
                <div className="glass-card" style={{ padding: '0' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead>
                      <tr style={{ borderBottom: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.02)' }}>
                        <th style={{ padding: '1.5rem 2rem', color: 'var(--text-muted)', fontWeight: '500' }}>{t('tableStudentName')}</th>
                        <th style={{ padding: '1.5rem 2rem', color: 'var(--text-muted)', fontWeight: '500' }}>{t('tableGroup')}</th>
                        <th style={{ padding: '1.5rem 2rem', color: 'var(--text-muted)', fontWeight: '500' }}>{t('tablePhone')}</th>
                        <th style={{ padding: '1.5rem 2rem', color: 'var(--text-muted)', fontWeight: '500' }}>{t('tableRating')}</th>
                        <th style={{ padding: '1.5rem 2rem', color: 'var(--text-muted)', fontWeight: '500' }}>{lang === 'uz' ? 'Tangalar' : lang === 'ru' ? 'Монеты' : 'Coins'}</th>
                        <th style={{ padding: '1.5rem 2rem', color: 'var(--text-muted)', fontWeight: '500' }}>{t('tableActions')}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {students.map(s => (
                        <tr key={s.id} style={{ borderBottom: '1px solid var(--glass-border)', cursor: 'pointer', background: s.status === 'frozen' ? 'rgba(245, 158, 11, 0.05)' : 'transparent' }} onClick={() => handleViewDetails(s, t('studentRoleName'))}>
                          <td style={{ padding: '1.5rem 2rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                              <div className="avatar" style={{ width: '32px', height: '32px', fontSize: '1rem', background: s.status === 'frozen' ? 'var(--warning)' : undefined, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{s.avatar || s.name[0]}</div>
                              <span style={{ fontWeight: '600', color: s.status === 'frozen' ? 'var(--warning)' : undefined }}>{s.name}</span>
                            </div>
                          </td>
                          <td style={{ padding: '1.5rem 2rem' }}><span className="day-tag" style={{ borderColor: s.status === 'frozen' ? 'var(--warning)' : undefined, color: s.status === 'frozen' ? 'var(--warning)' : undefined, background: s.status === 'frozen' ? 'rgba(245, 158, 11, 0.1)' : undefined }}>{s.group}</span></td>
                          <td style={{ padding: '1.5rem 2rem', color: s.status === 'frozen' ? 'rgba(245, 158, 11, 0.7)' : 'var(--text-muted)' }}>{s.phone}</td>
                          <td style={{ padding: '1.5rem 2rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                              <div style={{ flex: 1, height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px', overflow: 'hidden' }}>
                                <div style={{ width: `${s.score}%`, height: '100%', background: 'var(--success)' }}></div>
                              </div>
                              <span style={{ fontSize: '0.85rem', color: 'var(--success)' }}>{s.score}%</span>
                            </div>
                          </td>
                          <td style={{ padding: '1.5rem 2rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#ff8c00', fontWeight: '700' }}>
                              <Coins size={16} color="#ff8c00" />
                              <span>{s.coins || 0}</span>
                            </div>
                          </td>
                          <td style={{ padding: '1.5rem 2rem' }}>
                            <div className="item-actions" onClick={e => e.stopPropagation()}>
                              <button className="action-btn edit" onClick={() => handleViewDetails(s, t('studentRoleName'))}><Edit2 size={16} /></button>
                              <button className="action-btn delete"><Trash2 size={16} /></button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* TEACHERS SECTION PLACEHOLDER */}
            {activeTab === 'teachers' && (
              <div>
                <div className="section-header">
                  <div>
                    <h2 className="section-title">{t('teachersManagement')}</h2>
                    <p className="section-subtitle">{t('teachersSub')}</p>
                  </div>
                  <button className="btn-add" onClick={() => setIsAddTeacherModalOpen(true)}><PlusCircle size={18} /> {t('btnNewTeacher')}</button>
                </div>
                <div className="groups-grid">
                  {teachers.map(tData => (
                    <div key={tData.id} className="glass-card group-item" style={{ cursor: 'pointer' }} onClick={() => handleViewDetails(tData, t('teacherRole'))}>
                      <div className="group-info">
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                          <div className="avatar" style={{ width: '48px', height: '48px', fontSize: '1.2rem', background: 'linear-gradient(135deg, var(--secondary), var(--accent))' }}>{tData.name[0]}</div>
                          <div>
                            <h3 className="group-name" style={{ marginBottom: '0' }}>{tData.name}</h3>
                            <span style={{ color: 'var(--accent)', fontSize: '0.85rem' }}>{tData.subject}</span>
                          </div>
                        </div>
                        <div className="group-meta">
                          <span className="group-time"><Key size={14} /> @{tData.username}</span>
                          <span className="group-time" style={{ color: 'var(--success)' }}><Activity size={14} /> {t('teacherActiveStatus')}</span>
                        </div>
                      </div>
                      <div className="item-actions" style={{ flexDirection: 'column' }} onClick={e => e.stopPropagation()}>
                        <button className="action-btn edit" onClick={() => handleEditTeacher(tData)}><Edit2 size={16} /></button>
                        <button className="action-btn delete" onClick={() => handleDeleteTeacher(tData.id)}><Trash2 size={16} /></button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* GROUPS SECTION */}
            {activeTab === 'groups' && (
              <div>
                {adminGroupToast && (
                  <div className="glass-card fade-in" style={{ padding: '1rem 1.5rem', background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.3)', color: 'var(--success)', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '0.8rem', fontWeight: '600', marginBottom: '1.5rem' }}>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--success)' }}></div>
                    {adminGroupToast}
                  </div>
                )}

                {selectedAdminGroup === null ? (
                  <>
                    <div className="section-header">
                      <div>
                        <h2 className="section-title">{t('groupsManagement')}</h2>
                        <p className="section-subtitle">{t('groupsSub')}</p>
                      </div>
                      <button className="btn-add" onClick={() => setIsAddGroupModalOpen(true)}><PlusCircle size={18} /> {t('btnNewGroup')}</button>
                    </div>
                    <div className="groups-grid">
                      {groups.map(g => (
                        <div key={g.id} className="glass-card group-item" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', cursor: 'pointer', transition: 'all 0.3s ease' }} onClick={() => setSelectedAdminGroup(g)}>
                          <div className="group-info" style={{ width: '100%' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', marginBottom: '1rem' }}>
                              <h3 className="group-name" style={{ margin: 0 }}>{g.name}</h3>
                              <span className="day-tag">{g.startTime} - {g.endTime}</span>
                            </div>
                            <div className="group-meta" style={{ marginBottom: '1rem' }}>
                              <span className="group-time"><User size={14} /> {t('groupTeacher')}: {g.teacher}</span>
                              <span className="group-time"><Users size={14} /> {g.students?.length || 0} {t('groupStudentsCount')}</span>
                            </div>
                            <div className="group-days">
                              {g.days.map(d => <span key={d} className="day-tag">{d}</span>)}
                            </div>
                            <div style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary)', fontSize: '0.85rem', fontWeight: '600' }}>
                              <ChevronRight size={16} /> {t('groupManageAttendance')}
                            </div>
                          </div>
                          <div className="item-actions" style={{ position: 'absolute', top: '1rem', right: '1rem' }} onClick={e => e.stopPropagation()}>
                            <button className="action-btn edit" onClick={() => { setEditingGroup(g); setIsEditGroupModalOpen(true); }}><Edit2 size={16} /></button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                ) : (
                  <>
                    <button className="btn" style={{ width: 'fit-content', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', display: 'flex', alignItems: 'center', gap: '0.5rem', margin: '0 0 1.5rem 0', boxShadow: 'none' }} onClick={() => setSelectedAdminGroup(null)}>
                      &larr; {t('groupBackToList')}
                    </button>

                    <div className="section-header" style={{ marginTop: '0' }}>
                      <div>
                        <h2 className="section-title">{selectedAdminGroup.name} — {t('groupAttendanceTitle')}</h2>
                        <p className="section-subtitle">{t('groupTeacher')}: {selectedAdminGroup.teacher} • {selectedAdminGroup.startTime} - {selectedAdminGroup.endTime} • {selectedAdminGroup.days.join(', ')}</p>
                      </div>
                      <button className="btn-add" onClick={() => { setEditingGroup(selectedAdminGroup); setIsEditGroupModalOpen(true); }}><Edit2 size={16} /> {t('btnEditGroup')}</button>
                    </div>

                    {/* Stats row */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
                      <div className="glass-card stat-card">
                        <div className="stat-header">
                          <div className="stat-info">
                            <span className="stat-val">{selectedAdminGroup.students?.length || 0}</span>
                            <span className="stat-label">{t('groupTotalStudents')}</span>
                          </div>
                          <div className="stat-icon-wrapper blue"><Users size={24} /></div>
                        </div>
                      </div>
                      <div className="glass-card stat-card">
                        <div className="stat-header">
                          <div className="stat-info">
                            <span className="stat-val">{selectedAdminGroup.students?.filter((_, idx) => adminAttendanceList[`admin-${selectedAdminGroup.id}-${idx}`] !== false).length || selectedAdminGroup.students?.length || 0}</span>
                            <span className="stat-label">{t('groupPresentToday')}</span>
                          </div>
                          <div className="stat-icon-wrapper green"><Activity size={24} /></div>
                        </div>
                      </div>
                      <div className="glass-card stat-card">
                        <div className="stat-header">
                          <div className="stat-info">
                            <span className="stat-val">{selectedAdminGroup.students?.filter((_, idx) => adminAttendanceList[`admin-${selectedAdminGroup.id}-${idx}`] === false).length || 0}</span>
                            <span className="stat-label">{t('groupAbsentToday')}</span>
                          </div>
                          <div className="stat-icon-wrapper" style={{ background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444' }}><Clock size={24} /></div>
                        </div>
                      </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: '2rem' }}>
                      {/* Attendance checklist */}
                      <div className="glass-card" style={{ padding: '2rem' }}>
                        <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: '700' }}>
                          <Users size={20} color="var(--primary)" /> {t('groupTodayAttendanceCheck')}
                        </h3>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '1.5rem' }}>
                          {new Date().toLocaleDateString(lang === 'uz' ? 'uz-UZ' : lang === 'ru' ? 'ru-RU' : 'en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                        </p>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', marginBottom: '2rem' }}>
                          {(selectedAdminGroup.students || []).map((studentName, idx) => {
                            const studentKey = `admin-${selectedAdminGroup.id}-${idx}`;
                            const isPresent = adminAttendanceList[studentKey] !== false;
                            return (
                              <div key={idx} style={{ 
                                padding: '1rem', 
                                background: isPresent ? 'rgba(16, 185, 129, 0.03)' : 'rgba(239, 68, 68, 0.03)', 
                                border: `1px solid ${isPresent ? 'rgba(16, 185, 129, 0.15)' : 'rgba(239, 68, 68, 0.15)'}`, 
                                borderRadius: '12px', 
                                display: 'flex', 
                                justifyContent: 'space-between', 
                                alignItems: 'center',
                                transition: 'all 0.2s ease'
                              }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                  <div className="avatar" style={{ width: '36px', height: '36px', fontSize: '0.85rem', background: isPresent ? 'var(--primary)' : 'rgba(239, 68, 68, 0.6)' }}>{studentName[0]}</div>
                                  <div>
                                    <span style={{ fontWeight: '600', display: 'block' }}>{studentName}</span>
                                    <span style={{ fontSize: '0.75rem', color: isPresent ? 'var(--success)' : '#ef4444' }}>{isPresent ? t('groupStatusPresent') : t('groupStatusAbsent')}</span>
                                  </div>
                                </div>
                                <input 
                                  type="checkbox" 
                                  style={{ width: '22px', height: '22px', cursor: 'pointer', accentColor: 'var(--primary)' }}
                                  checked={isPresent}
                                  onChange={(e) => setAdminAttendanceList({...adminAttendanceList, [studentKey]: e.target.checked})}
                                />
                              </div>
                            );
                          })}
                        </div>

                        <button className="btn" style={{ width: '100%' }} onClick={() => {
                          setAdminGroupToast(t('groupMsgAttendanceSaved').replace('{name}', selectedAdminGroup.name));
                          setTimeout(() => setAdminGroupToast(''), 4000);
                        }}>
                          {t('btnSaveAttendance')}
                        </button>
                      </div>

                      {/* Group info & quick stats */}
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                        <div className="glass-card" style={{ padding: '2rem' }}>
                          <h3 style={{ fontSize: '1.2rem', marginBottom: '1.2rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: '700' }}>
                            <BookOpen size={20} color="var(--accent)" /> {t('groupInfoTitle')}
                          </h3>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.8rem' }}>
                              <span style={{ color: 'var(--text-muted)' }}>{t('groupNameLabel')}</span>
                              <span style={{ fontWeight: '600' }}>{selectedAdminGroup.name}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.8rem' }}>
                              <span style={{ color: 'var(--text-muted)' }}>{t('groupTeacherLabel')}</span>
                              <span style={{ fontWeight: '600' }}>{selectedAdminGroup.teacher}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.8rem' }}>
                              <span style={{ color: 'var(--text-muted)' }}>{t('groupLessonTimeLabel')}</span>
                              <span style={{ fontWeight: '600' }}>{selectedAdminGroup.startTime} - {selectedAdminGroup.endTime}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.8rem' }}>
                              <span style={{ color: 'var(--text-muted)' }}>{t('groupLessonDaysLabel')}</span>
                              <div style={{ display: 'flex', gap: '0.3rem' }}>
                                {selectedAdminGroup.days.map(d => <span key={d} className="day-tag" style={{ margin: 0 }}>{d}</span>)}
                              </div>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                              <span style={{ color: 'var(--text-muted)' }}>{t('groupStudentsCountLabel')}</span>
                              <span style={{ fontWeight: '600', color: 'var(--primary)' }}>{selectedAdminGroup.students?.length || 0}</span>
                            </div>
                          </div>
                        </div>

                        <div className="glass-card" style={{ padding: '2rem' }}>
                          <h3 style={{ fontSize: '1.2rem', marginBottom: '1.2rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: '700' }}>
                            <BarChart3 size={20} color="var(--primary)" /> {t('groupAttendanceStatsTitle')}
                          </h3>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                            <div>
                              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                <span style={{ fontSize: '0.95rem' }}>{t('groupStatsThisWeek')}</span>
                                <span style={{ fontWeight: '600', color: 'var(--success)' }}>94%</span>
                              </div>
                              <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', overflow: 'hidden' }}>
                                <div style={{ width: '94%', height: '100%', background: 'var(--success)', borderRadius: '4px', transition: 'width 0.5s ease' }}></div>
                              </div>
                            </div>
                            <div>
                              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                <span style={{ fontSize: '0.95rem' }}>{t('groupStatsLastWeek')}</span>
                                <span style={{ fontWeight: '600', color: 'var(--primary)' }}>88%</span>
                              </div>
                              <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', overflow: 'hidden' }}>
                                <div style={{ width: '88%', height: '100%', background: 'var(--primary)', borderRadius: '4px', transition: 'width 0.5s ease' }}></div>
                              </div>
                            </div>
                            <div>
                              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                <span style={{ fontSize: '0.95rem' }}>{t('statsMonthlyAvg')}</span>
                                <span style={{ fontWeight: '600', color: 'var(--accent)' }}>91%</span>
                              </div>
                              <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', overflow: 'hidden' }}>
                                <div style={{ width: '91%', height: '100%', background: 'var(--accent)', borderRadius: '4px', transition: 'width 0.5s ease' }}></div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>
            )}

            {/* AI ASSISTANT / ANALYTICS SECTION */}
            {activeTab === 'analytics' && (
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '2rem', height: '100%' }}>
                {/* Analytics Panel */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  <div className="section-header">
                    <div>
                      <h2 className="section-title">{t('analyticsResults')}</h2>
                      <p className="section-subtitle">{t('analyticsSub')}</p>
                    </div>
                  </div>
                  
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
                    <div className="glass-card stat-card" style={{ padding: '1.5rem' }}>
                      <div className="stat-icon"><Users size={24} color="var(--primary)" /></div>
                      <div className="stat-value">120</div>
                      <div className="stat-label">{t('statActiveStudents')}</div>
                      <div className="stat-trend positive" style={{ marginTop: '0.5rem', fontSize: '0.85rem' }}>+12% {t('statTrendPastMonth')}</div>
                    </div>
                    <div className="glass-card stat-card" style={{ padding: '1.5rem' }}>
                      <div className="stat-icon"><Activity size={24} color="var(--secondary)" /></div>
                      <div className="stat-value">92%</div>
                      <div className="stat-label">{t('avgAttendance')}</div>
                      <div className="stat-trend positive" style={{ marginTop: '0.5rem', fontSize: '0.85rem' }}>+5% {t('statTrendPastMonth')}</div>
                    </div>
                    <div className="glass-card stat-card" style={{ padding: '1.5rem' }}>
                      <div className="stat-icon"><TrendingUp size={24} color="var(--success)" /></div>
                      <div className="stat-value">$15K</div>
                      <div className="stat-label">{t('analyticsRevenue')}</div>
                      <div className="stat-trend positive" style={{ marginTop: '0.5rem', fontSize: '0.85rem' }}>+15% {t('statTrendPastMonth')}</div>
                    </div>
                  </div>

                  <div className="glass-card" style={{ flex: 1, padding: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                    <BrainCircuit size={48} color="var(--text-muted)" style={{ marginBottom: '1rem', opacity: 0.5 }} />
                    <h3 style={{ color: 'var(--text-muted)' }}>{t('analyticsSoonCharts')}</h3>
                  </div>
                </div>

                {/* AI Chat Interface */}
                <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 100px)', padding: '0', overflow: 'hidden' }}>
                  <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--glass-border)', display: 'flex', alignItems: 'center', gap: '1rem', background: 'rgba(0,0,0,0.2)' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--primary), var(--accent))', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <BrainCircuit size={20} color="white" />
                    </div>
                    <div>
                      <h3 style={{ fontSize: '1rem', margin: 0 }}>Nexus AI</h3>
                      <span style={{ fontSize: '0.8rem', color: 'var(--success)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}><div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--success)' }}></div> {t('statusOnline')}</span>
                    </div>
                  </div>
                  
                  <div style={{ flex: 1, padding: '1.5rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {chatMessages.map(msg => (
                      <div key={msg.id} style={{ display: 'flex', justifyContent: msg.sender === 'user' ? 'flex-end' : 'flex-start' }}>
                        <div style={{ 
                          maxWidth: '80%', 
                          padding: '0.8rem 1.2rem', 
                          borderRadius: msg.sender === 'user' ? '18px 18px 0 18px' : '18px 18px 18px 0',
                          background: msg.sender === 'user' ? 'var(--primary)' : 'rgba(255,255,255,0.05)',
                          border: msg.sender === 'user' ? 'none' : '1px solid var(--glass-border)',
                          color: msg.sender === 'user' ? 'white' : 'var(--text-main)',
                          fontSize: '0.9rem',
                          lineHeight: '1.4'
                        }}>
                          {msg.text || (msg.id === 1 ? t('chatWelcome') : '')}
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <form onSubmit={handleSendMessage} style={{ padding: '1rem', borderTop: '1px solid var(--glass-border)', display: 'flex', gap: '0.5rem', background: 'rgba(0,0,0,0.2)' }}>
                    <input 
                      type="text" 
                      className="form-input" 
                      style={{ margin: 0, padding: '0.8rem 1rem', borderRadius: '20px' }} 
                      placeholder={t('chatInputPlace')} 
                      value={chatInput} 
                      onChange={e => setChatInput(e.target.value)} 
                    />
                    <button type="submit" className="btn" style={{ margin: 0, width: '45px', height: '45px', padding: 0, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
                    </button>
                  </form>
                </div>
              </div>
            )}

            {/* COURSES SECTION */}
            {activeTab === 'courses' && (
              <div>
                <div className="section-header">
                  <div>
                    <h2 className="section-title">{t('coursesManagement')}</h2>
                    <p className="section-subtitle">{t('coursesSub')}</p>
                  </div>
                  <button className="btn-add" onClick={() => setIsAddCourseModalOpen(true)}><PlusCircle size={18} /> {t('btnNewCourse')}</button>
                </div>
                <div className="groups-grid">
                  {courses.map(c => (
                    <div key={c.id} className="glass-card group-item" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                      <div className="group-info" style={{ width: '100%' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', marginBottom: '1rem' }}>
                          <h3 className="group-name" style={{ margin: 0, color: 'var(--primary-light)' }}>{c.name}</h3>
                          <span className="day-tag" style={{ background: 'rgba(16, 185, 129, 0.2)', color: '#10b981', border: '1px solid rgba(16, 185, 129, 0.3)' }}>{c.price}</span>
                        </div>
                        <div className="group-meta" style={{ marginBottom: '1rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                          <span className="group-time"><Activity size={14} /> {t('courseLevel')}: {c.level}</span>
                          <span className="group-time"><Clock size={14} /> {t('courseDuration')}: {c.duration}</span>
                          <span className="group-time"><Users size={14} /> {t('courseStudents')}: {c.studentsCount}</span>
                        </div>
                        <div className="group-days" style={{ marginTop: '0.5rem' }}>
                          <span className="day-tag" style={{ background: 'rgba(124, 58, 237, 0.1)', color: 'var(--primary-light)', border: '1px solid rgba(124, 58, 237, 0.2)' }}>{t('courseDetailsBtn')}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* MOLIYA SECTION */}
            {activeTab === 'payments' && (
              <div>
                <div className="section-header">
                  <div>
                    <h2 className="section-title">{t('financePanel')}</h2>
                    <p className="section-subtitle">{t('financeSub')}</p>
                  </div>
                  <button className="btn-add"><Download size={18} /> {t('downloadReport')}</button>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                  {/* Students Payments */}
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1.5rem' }}>
                      <div className="stat-icon-wrapper green" style={{ width: '40px', height: '40px' }}><CreditCard size={20} /></div>
                      <h3 style={{ fontSize: '1.2rem', fontWeight: '600' }}>{t('financeStudentsPayments')}</h3>
                    </div>
                    <div className="glass-card" style={{ padding: '0' }}>
                      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                        <thead>
                          <tr style={{ borderBottom: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.02)' }}>
                            <th style={{ padding: '1rem 1.5rem', color: 'var(--text-muted)', fontWeight: '500', fontSize: '0.9rem' }}>{t('financeTableStudent')}</th>
                            <th style={{ padding: '1rem 1.5rem', color: 'var(--text-muted)', fontWeight: '500', fontSize: '0.9rem' }}>{t('financeTableAmount')}</th>
                            <th style={{ padding: '1rem 1.5rem', color: 'var(--text-muted)', fontWeight: '500', fontSize: '0.9rem' }}>{t('financeTableStatus')}</th>
                          </tr>
                        </thead>
                        <tbody>
                          {students.map((s, idx) => (
                            <tr key={s.id} style={{ borderBottom: '1px solid var(--glass-border)' }}>
                              <td style={{ padding: '1rem 1.5rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                                  <div className="avatar" style={{ width: '28px', height: '28px', fontSize: '0.9rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{s.avatar || s.name[0]}</div>
                                  <span style={{ fontWeight: '500', fontSize: '0.9rem' }}>{s.name}</span>
                                </div>
                              </td>
                              <td style={{ padding: '1rem 1.5rem', fontWeight: '600' }}>
                                {idx % 2 === 0 ? '$200' : '$400'}
                              </td>
                              <td style={{ padding: '1rem 1.5rem' }}>
                                <span className="day-tag" style={{ background: 'rgba(16, 185, 129, 0.1)', color: 'var(--success)', border: '1px solid rgba(16, 185, 129, 0.2)' }}>{t('financeTablePaid')}</span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Teachers Salaries */}
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1.5rem' }}>
                      <div className="stat-icon-wrapper purple" style={{ width: '40px', height: '40px' }}><Activity size={20} /></div>
                      <h3 style={{ fontSize: '1.2rem', fontWeight: '600' }}>{t('financeTeachersSalaries')}</h3>
                    </div>
                    <div className="glass-card" style={{ padding: '0' }}>
                      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                        <thead>
                          <tr style={{ borderBottom: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.02)' }}>
                            <th style={{ padding: '1rem 1.5rem', color: 'var(--text-muted)', fontWeight: '500', fontSize: '0.9rem' }}>{t('groupTeacher')}</th>
                            <th style={{ padding: '1rem 1.5rem', color: 'var(--text-muted)', fontWeight: '500', fontSize: '0.9rem' }}>{t('financeTableAmount')}</th>
                            <th style={{ padding: '1rem 1.5rem', color: 'var(--text-muted)', fontWeight: '500', fontSize: '0.9rem' }}>{t('financeTableStatus')}</th>
                          </tr>
                        </thead>
                        <tbody>
                          {teachers.slice(0, 4).map((tVal, idx) => (
                            <tr key={tVal.id} style={{ borderBottom: '1px solid var(--glass-border)' }}>
                              <td style={{ padding: '1rem 1.5rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                                  <div className="avatar" style={{ width: '28px', height: '28px', fontSize: '0.7rem', background: 'linear-gradient(135deg, var(--secondary), var(--accent))' }}>{tVal.name[0]}</div>
                                  <span style={{ fontWeight: '500', fontSize: '0.9rem' }}>{tVal.name}</span>
                                </div>
                              </td>
                              <td style={{ padding: '1rem 1.5rem', fontWeight: '600' }}>
                                ${tVal.salary || (1000 + idx * 200)}
                              </td>
                              <td style={{ padding: '1rem 1.5rem' }}>
                                <span className="day-tag" style={{ background: 'rgba(59, 130, 246, 0.1)', color: 'var(--secondary)', border: '1px solid rgba(59, 130, 246, 0.2)' }}>{t('financeTablePaying')}</span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* SETTINGS SECTION */}
            {activeTab === 'settings' && (
              <div>
                <div className="section-header">
                  <div>
                    <h2 className="section-title">{t('navSettings')}</h2>
                    <p className="section-subtitle">{t('settingsSub')} ({user?.role === 'admin' ? t('adminRole') : user?.role === 'teacher' ? t('teacherRole') : t('studentRole')})</p>
                  </div>
                </div>

                {settingsMessage.text && (
                  <div style={{
                    background: settingsMessage.type === 'success' ? 'rgba(16, 185, 129, 0.15)' : 'rgba(239, 68, 68, 0.15)',
                    border: `1px solid ${settingsMessage.type === 'success' ? 'rgba(16, 185, 129, 0.3)' : 'rgba(239, 68, 68, 0.3)'}`,
                    color: settingsMessage.type === 'success' ? '#10b981' : '#ef4444',
                    padding: '1rem',
                    borderRadius: '12px',
                    marginBottom: '1.5rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.8rem',
                    fontWeight: '500',
                    animation: 'fadeIn 0.3s ease'
                  }}>
                    <ShieldCheck size={20} />
                    <span>{settingsMessage.text}</span>
                  </div>
                )}

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                  {/* Left Column */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    {/* Profil Sozlamalari */}
                    <form className="glass-card" onSubmit={(e) => {
                      e.preventDefault();
                      setSettingsMessage({ text: t('settingsMsgInfoSaved'), type: 'success' });
                      setTimeout(() => setSettingsMessage({ text: '', type: '' }), 4000);
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1.5rem' }}>
                        <div className="stat-icon-wrapper blue" style={{ width: '40px', height: '40px', background: 'rgba(59, 130, 246, 0.1)', color: '#3b82f6' }}><User size={20} /></div>
                        <h3 style={{ fontSize: '1.2rem', fontWeight: '600' }}>{t('settingsPersonalTitle')}</h3>
                      </div>

                      {user.role === 'student' && (
                        <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                          <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '0.8rem', display: 'block' }}>
                            {lang === 'uz' ? 'Avatar / Shaxsiy Qahramoningizni Tanlang' : lang === 'ru' ? 'Выберите аватар / своего героя' : 'Choose Avatar / Your Hero'}
                          </label>
                          <div style={{ 
                            display: 'grid', 
                            gridTemplateColumns: 'repeat(7, 1fr)', 
                            gap: '0.8rem', 
                            background: 'rgba(255,255,255,0.02)', 
                            padding: '1rem', 
                            borderRadius: '16px', 
                            border: '1px solid var(--glass-border)' 
                          }}>
                            {[
                              { emoji: '🐐', name: 'Messi' },
                              { emoji: '👑', name: 'Ronaldo' },
                              { emoji: '⚡', name: 'Mbappé' },
                              { emoji: '🎮', name: 'Neymar' },
                              { emoji: '🤖', name: 'Haaland' },
                              { emoji: '🇪🇬', name: 'Salah' },
                              { emoji: '🦁', name: 'Zlatan' },
                              { emoji: '🧙‍♂️', name: 'De Bruyne' },
                              { emoji: '⚽', name: 'Classic' },
                              { emoji: '🚀', name: 'Rocket' },
                              { emoji: '🔥', name: 'Fire' },
                              { emoji: '🦊', name: 'Fox' },
                              { emoji: '🐼', name: 'Panda' },
                              { emoji: '🏆', name: 'Cup' }
                            ].map((opt) => {
                              const isSelected = selectedAvatar === opt.emoji;
                              return (
                                <button
                                  key={opt.emoji}
                                  type="button"
                                  onClick={() => handleSelectAvatar(opt.emoji)}
                                  className="avatar-option"
                                  style={{
                                    fontSize: '1.6rem',
                                    padding: '0.5rem',
                                    background: isSelected ? 'linear-gradient(135deg, var(--primary), var(--secondary))' : 'rgba(255,255,255,0.05)',
                                    border: isSelected ? '1px solid rgba(255,255,255,0.4)' : '1px solid var(--glass-border)',
                                    borderRadius: '12px',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '0.2rem',
                                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                                    transform: isSelected ? 'scale(1.15) translateY(-3px)' : 'none',
                                    boxShadow: isSelected ? 'var(--glow-primary)' : 'none'
                                  }}
                                  title={opt.name}
                                >
                                  <span>{opt.emoji}</span>
                                  <span style={{ fontSize: '0.6rem', opacity: 0.8, fontWeight: '600' }}>{opt.name}</span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}
                      <div className="form-group">
                        <label>{t('settingsFullName')}</label>
                        <input type="text" className="form-input" required value={personalName} onChange={e => setPersonalName(e.target.value)} />
                      </div>
                      <div className="form-group">
                        <label>{t('settingsEmail')}</label>
                        <input type="email" className="form-input" required value={personalEmail} onChange={e => setPersonalEmail(e.target.value)} />
                      </div>
                      <div className="form-group">
                        <label>{t('settingsPhone')}</label>
                        <input type="text" className="form-input" required value={personalPhone} onChange={e => setPersonalPhone(e.target.value)} />
                      </div>
                      <button type="submit" className="btn" style={{ width: '100%' }}>{t('settingsSavePersonal')}</button>
                    </form>

                    {/* Xavfsizlik */}
                    <form className="glass-card" onSubmit={(e) => {
                      e.preventDefault();
                      if (!currentPassword) {
                        setSettingsMessage({ text: t('settingsMsgPassReq'), type: 'error' });
                        return;
                      }
                      if (newPassword !== confirmPassword) {
                        setSettingsMessage({ text: t('settingsMsgPassMismatch'), type: 'error' });
                        return;
                      }
                      setSettingsMessage({ text: t('settingsMsgPassUpdated'), type: 'success' });
                      setCurrentPassword('');
                      setNewPassword('');
                      setConfirmPassword('');
                      setTimeout(() => setSettingsMessage({ text: '', type: '' }), 4000);
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1.5rem' }}>
                        <div className="stat-icon-wrapper red" style={{ width: '40px', height: '40px', background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444' }}><ShieldCheck size={20} /></div>
                        <h3 style={{ fontSize: '1.2rem', fontWeight: '600' }}>{t('settingsSecurityTitle')}</h3>
                      </div>
                      <div className="form-group">
                        <label>{t('settingsCurrentPass')}</label>
                        <input type="password" className="form-input" placeholder="••••••••" value={currentPassword} onChange={e => setCurrentPassword(e.target.value)} />
                      </div>
                      <div className="form-group">
                        <label>{t('settingsNewPass')}</label>
                        <input type="password" className="form-input" placeholder="••••••••" value={newPassword} onChange={e => setNewPassword(e.target.value)} />
                      </div>
                      <div className="form-group">
                        <label>{t('settingsConfirmNewPass')}</label>
                        <input type="password" className="form-input" placeholder="••••••••" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} />
                      </div>
                      <button type="submit" className="btn" style={{ width: '100%', background: 'var(--danger)', color: 'white', border: 'none' }}>{t('settingsUpdatePass')}</button>
                    </form>
                  </div>

                  {/* Right Column */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    {/* Tizim Sozlamalari */}
                    <div className="glass-card">
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1.5rem' }}>
                        <div className="stat-icon-wrapper purple" style={{ width: '40px', height: '40px', background: 'rgba(168, 85, 247, 0.1)', color: '#a855f7' }}><Settings size={20} /></div>
                        <h3 style={{ fontSize: '1.2rem', fontWeight: '600' }}>{t('settingsInterfaceTitle')}</h3>
                      </div>
                      <div className="form-group">
                        <label>{t('settingsSystemLanguage')}</label>
                        <select 
                          className="form-input" 
                          value={lang} 
                          onChange={(e) => {
                            setLang(e.target.value);
                            localStorage.setItem('lang', e.target.value);
                          }}
                        >
                          <option value="uz">O'zbekcha</option>
                          <option value="ru">Русский</option>
                          <option value="en">English</option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>{t('settingsTheme')}</label>
                        <select 
                          className="form-input" 
                          value={theme} 
                          onChange={(e) => setTheme(e.target.value)}
                        >
                          <option value="dark">{t('settingsThemeDark')}</option>
                          <option value="light">{t('settingsThemeLight')}</option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>{t('settingsTimeZone')}</label>
                        <select className="form-input" defaultValue="uzt">
                          <option value="uzt">Tashkent (GMT+5)</option>
                          <option value="ast">Astana (GMT+5)</option>
                        </select>
                      </div>
                      <button className="btn" style={{ width: '100%' }} onClick={() => {
                        setSettingsMessage({ text: t('settingsMsgInterfaceSaved'), type: 'success' });
                        setTimeout(() => setSettingsMessage({ text: '', type: '' }), 4000);
                      }}>{t('settingsSaveInterface')}</button>
                    </div>

                    {/* Xabarnomalar */}
                    <div className="glass-card">
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1.5rem' }}>
                        <div className="stat-icon-wrapper green" style={{ width: '40px', height: '40px', background: 'rgba(16, 185, 129, 0.1)', color: '#10b981' }}><Bell size={20} /></div>
                        <h3 style={{ fontSize: '1.2rem', fontWeight: '600' }}>{t('settingsNotificationsTitle')}</h3>
                      </div>
                      
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem', paddingBottom: '1rem', borderBottom: '1px solid var(--glass-border)' }}>
                        <div>
                          <h4 style={{ fontSize: '0.95rem', marginBottom: '0.2rem' }}>{t('settingsNotifNewStudent')}</h4>
                          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: 0 }}>{t('settingsNotifNewStudentDesc')}</p>
                        </div>
                        <input type="checkbox" defaultChecked style={{ width: '18px', height: '18px', cursor: 'pointer' }} />
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem', paddingBottom: '1rem', borderBottom: '1px solid var(--glass-border)' }}>
                        <div>
                          <h4 style={{ fontSize: '0.95rem', marginBottom: '0.2rem' }}>{t('settingsNotifSms')}</h4>
                          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: 0 }}>{t('settingsNotifSmsDesc')}</p>
                        </div>
                        <input type="checkbox" defaultChecked style={{ width: '18px', height: '18px', cursor: 'pointer' }} />
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                        <div>
                          <h4 style={{ fontSize: '0.95rem', marginBottom: '0.2rem' }}>{t('settingsNotifErrors')}</h4>
                          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: 0 }}>{t('settingsNotifErrorsDesc')}</p>
                        </div>
                        <input type="checkbox" style={{ width: '18px', height: '18px', cursor: 'pointer' }} />
                      </div>

                      <button className="btn" style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)' }} onClick={() => {
                        setSettingsMessage({ text: t('settingsMsgNotifSaved'), type: 'success' });
                        setTimeout(() => setSettingsMessage({ text: '', type: '' }), 4000);
                      }}>{t('settingsSaveNotif')}</button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TEACHER FINANCE SECTION */}
            {activeTab === 'teacher-finance' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                <div className="section-header">
                  <div>
                    <h2 className="section-title">Moliya va Daromadlar</h2>
                    <p className="section-subtitle">Sizning oylik ish haqlaringiz, mukofot va moliyaviy tahlillaringiz</p>
                  </div>
                </div>

                {/* Finance Stats Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
                  <div className="glass-card stat-card" style={{ padding: '1.5rem', display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    <div className="stat-icon-wrapper green" style={{ width: '48px', height: '48px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Coins size={24} />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                      <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Joriy Oylik To'lov</span>
                      <span style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--text-main)' }}>9,700,000 UZS</span>
                      <span className="stat-trend up" style={{ fontSize: '0.8rem', marginTop: '0.2rem' }}>1-iyun kutilmoqda</span>
                    </div>
                  </div>

                  <div className="glass-card stat-card" style={{ padding: '1.5rem', display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    <div className="stat-icon-wrapper purple" style={{ width: '48px', height: '48px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Award size={24} />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                      <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Joriy oydagi Premiya</span>
                      <span style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--text-main)' }}>1,200,000 UZS</span>
                      <span className="stat-trend up" style={{ fontSize: '0.8rem', marginTop: '0.2rem' }}>A'lo faoliyat bonusi</span>
                    </div>
                  </div>

                  <div className="glass-card stat-card" style={{ padding: '1.5rem', display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    <div className="stat-icon-wrapper blue" style={{ width: '48px', height: '48px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Wallet size={24} />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                      <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Jami Olingan Maosh</span>
                      <span style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--text-main)' }}>34,800,000 UZS</span>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>Mart - May oylari</span>
                    </div>
                  </div>
                </div>

                {/* Salary calculation and conditions grid */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                  {/* Payout breakdown */}
                  <div className="glass-card" style={{ padding: '2rem' }}>
                    <h3 style={{ fontSize: '1.2rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <Activity size={20} color="var(--primary)" /> Maosh Shakllanishi Formula
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                          <span style={{ fontSize: '0.95rem' }}>Asosiy Stavka (Dars soati bo'yicha)</span>
                          <span style={{ fontWeight: '600' }}>5,400,000 UZS</span>
                        </div>
                        <div style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.05)', borderRadius: '3px', overflow: 'hidden' }}>
                          <div style={{ width: '56%', height: '100%', background: 'var(--primary)', borderRadius: '3px' }}></div>
                        </div>
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.3rem', display: 'block' }}>36 dars soati * 150,000 UZS/soat</span>
                      </div>

                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                          <span style={{ fontSize: '0.95rem' }}>Talaba Soni Bonusi</span>
                          <span style={{ fontWeight: '600' }}>2,250,000 UZS</span>
                        </div>
                        <div style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.05)', borderRadius: '3px', overflow: 'hidden' }}>
                          <div style={{ width: '23%', height: '100%', background: 'var(--secondary)', borderRadius: '3px' }}></div>
                        </div>
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.3rem', display: 'block' }}>45 faol o'quvchi * 50,000 UZS</span>
                      </div>

                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                          <span style={{ fontSize: '0.95rem' }}>O'quvchilar Reyting Bonusi (4.9⭐)</span>
                          <span style={{ fontWeight: '600' }}>850,000 UZS</span>
                        </div>
                        <div style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.05)', borderRadius: '3px', overflow: 'hidden' }}>
                          <div style={{ width: '9%', height: '100%', background: 'var(--accent)', borderRadius: '3px' }}></div>
                        </div>
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.3rem', display: 'block' }}>4.8+ yuqori o'rtacha ko'rsatkich uchun</span>
                      </div>

                      <div style={{ borderTop: '1px dashed var(--glass-border)', paddingTop: '1.2rem', marginTop: '0.5rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                          <span style={{ fontSize: '0.95rem' }}>Joriy Premiya</span>
                          <span style={{ fontWeight: '600' }}>1,200,000 UZS</span>
                        </div>
                        <div style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.05)', borderRadius: '3px', overflow: 'hidden' }}>
                          <div style={{ width: '12%', height: '100%', background: 'var(--success)', borderRadius: '3px' }}></div>
                        </div>
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.3rem', display: 'block' }}>Oylik ko'rsatkichlar a'lo bajarganlik uchun</span>
                      </div>
                    </div>
                  </div>

                  {/* Achievements and targets */}
                  <div className="glass-card" style={{ padding: '2rem' }}>
                    <h3 style={{ fontSize: '1.2rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <Target size={20} color="var(--accent)" /> Premiya / Mukofot Shartlari
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                      <div style={{ padding: '1rem', background: 'rgba(16, 185, 129, 0.04)', borderRadius: '12px', border: '1px solid rgba(16, 185, 129, 0.15)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                          <h4 style={{ fontSize: '0.95rem', margin: '0 0 0.2rem 0' }}>Guruhda 90%+ Davomat</h4>
                          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Progress: 95% - Active!</span>
                        </div>
                        <span style={{ fontSize: '0.9rem', fontWeight: '700', color: 'var(--success)' }}>+300,000 UZS ✅</span>
                      </div>

                      <div style={{ padding: '1rem', background: 'rgba(16, 185, 129, 0.04)', borderRadius: '12px', border: '1px solid rgba(16, 185, 129, 0.15)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                          <h4 style={{ fontSize: '0.95rem', margin: '0 0 0.2rem 0' }}>O'rtacha O'zlashtirish 85%+</h4>
                          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Progress: 89% - Active!</span>
                        </div>
                        <span style={{ fontSize: '0.9rem', fontWeight: '700', color: 'var(--success)' }}>+500,000 UZS ✅</span>
                      </div>

                      <div style={{ padding: '1rem', background: 'rgba(16, 185, 129, 0.04)', borderRadius: '12px', border: '1px solid rgba(16, 185, 129, 0.15)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                          <h4 style={{ fontSize: '0.95rem', margin: '0 0 0.2rem 0' }}>Fikr-mulohazalar (Feedback) 4.8+</h4>
                          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Progress: 4.9 / 5.0 - Active!</span>
                        </div>
                        <span style={{ fontSize: '0.9rem', fontWeight: '700', color: 'var(--success)' }}>+400,000 UZS ✅</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Payments history table */}
                <div className="glass-card" style={{ padding: '2rem' }}>
                  <h3 style={{ fontSize: '1.2rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Clock size={20} color="var(--primary)" /> To'lovlar Tarixi
                  </h3>
                  <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                      <thead>
                        <tr style={{ borderBottom: '1px solid var(--glass-border)', paddingBottom: '1rem' }}>
                          <th style={{ padding: '1rem 0.5rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>O'quv Oyi</th>
                          <th style={{ padding: '1rem 0.5rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>Asosiy Stavka</th>
                          <th style={{ padding: '1rem 0.5rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>Bonuslar / Premiya</th>
                          <th style={{ padding: '1rem 0.5rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>Jami Summa</th>
                          <th style={{ padding: '1rem 0.5rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>To'lov Sanasi</th>
                          <th style={{ padding: '1rem 0.5rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>Holati</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.03)' }}>
                          <td style={{ padding: '1.2rem 0.5rem', fontWeight: '600' }}>May 2026</td>
                          <td style={{ padding: '1.2rem 0.5rem' }}>8,500,000 UZS</td>
                          <td style={{ padding: '1.2rem 0.5rem', color: 'var(--success)' }}>+1,200,000 UZS</td>
                          <td style={{ padding: '1.2rem 0.5rem', fontWeight: '700' }}>9,700,000 UZS</td>
                          <td style={{ padding: '1.2rem 0.5rem', color: 'var(--text-muted)' }}>24.05.2026</td>
                          <td style={{ padding: '1.2rem 0.5rem' }}>
                            <span style={{ padding: '0.3rem 0.8rem', background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.2)', color: 'var(--success)', borderRadius: '20px', fontSize: '0.8rem', fontWeight: '600' }}>To'landi</span>
                          </td>
                        </tr>
                        <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.03)' }}>
                          <td style={{ padding: '1.2rem 0.5rem', fontWeight: '600' }}>Aprel 2026</td>
                          <td style={{ padding: '1.2rem 0.5rem' }}>8,200,000 UZS</td>
                          <td style={{ padding: '1.2rem 0.5rem', color: 'var(--success)' }}>+1,000,000 UZS</td>
                          <td style={{ padding: '1.2rem 0.5rem', fontWeight: '700' }}>9,200,000 UZS</td>
                          <td style={{ padding: '1.2rem 0.5rem', color: 'var(--text-muted)' }}>05.05.2026</td>
                          <td style={{ padding: '1.2rem 0.5rem' }}>
                            <span style={{ padding: '0.3rem 0.8rem', background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.2)', color: 'var(--success)', borderRadius: '20px', fontSize: '0.8rem', fontWeight: '600' }}>To'landi</span>
                          </td>
                        </tr>
                        <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.03)' }}>
                          <td style={{ padding: '1.2rem 0.5rem', fontWeight: '600' }}>Mart 2026</td>
                          <td style={{ padding: '1.2rem 0.5rem' }}>7,800,000 UZS</td>
                          <td style={{ padding: '1.2rem 0.5rem', color: 'var(--success)' }}>+850,000 UZS</td>
                          <td style={{ padding: '1.2rem 0.5rem', fontWeight: '700' }}>8,650,000 UZS</td>
                          <td style={{ padding: '1.2rem 0.5rem', color: 'var(--text-muted)' }}>05.04.2026</td>
                          <td style={{ padding: '1.2rem 0.5rem' }}>
                            <span style={{ padding: '0.3rem 0.8rem', background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.2)', color: 'var(--success)', borderRadius: '20px', fontSize: '0.8rem', fontWeight: '600' }}>To'landi</span>
                          </td>
                        </tr>
                        <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.03)' }}>
                          <td style={{ padding: '1.2rem 0.5rem', fontWeight: '600' }}>Fevral 2026</td>
                          <td style={{ padding: '1.2rem 0.5rem' }}>7,250,000 UZS</td>
                          <td style={{ padding: '1.2rem 0.5rem', color: 'var(--success)' }}>+800,000 UZS</td>
                          <td style={{ padding: '1.2rem 0.5rem', fontWeight: '700' }}>8,050,000 UZS</td>
                          <td style={{ padding: '1.2rem 0.5rem', color: 'var(--text-muted)' }}>05.03.2026</td>
                          <td style={{ padding: '1.2rem 0.5rem' }}>
                            <span style={{ padding: '0.3rem 0.8rem', background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.2)', color: 'var(--success)', borderRadius: '20px', fontSize: '0.8rem', fontWeight: '600' }}>To'landi</span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* AI ASSISTANT SECTION FOR TEACHERS */}
            {activeTab === 'ai-assistant' && (
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '2rem', height: '100%' }}>
                {/* Analytics Panel */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  <div className="section-header">
                    <div>
                      <h2 className="section-title">AI Yordamchi va Tahlillar</h2>
                      <p className="section-subtitle">O'qituvchining dars samaradorligi va AI tavsiyalari</p>
                    </div>
                  </div>
                  
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
                    <div className="glass-card stat-card" style={{ padding: '1.5rem' }}>
                      <div className="stat-icon-wrapper blue" style={{ width: '48px', height: '48px', marginBottom: '0.5rem' }}><Users size={24} /></div>
                      <div className="stat-info">
                        <span className="stat-val">45</span>
                        <span className="stat-label">Mening O'quvchilarim</span>
                      </div>
                      <div className="stat-trend up" style={{ fontSize: '0.85rem', marginTop: '0.5rem' }}>Faol va faoliyatda</div>
                    </div>
                    <div className="glass-card stat-card" style={{ padding: '1.5rem' }}>
                      <div className="stat-icon-wrapper green" style={{ width: '48px', height: '48px', marginBottom: '0.5rem' }}><Activity size={24} /></div>
                      <div className="stat-info">
                        <span className="stat-val">89%</span>
                        <span className="stat-label">O'zlashtirish Darajasi</span>
                      </div>
                      <div className="stat-trend up" style={{ fontSize: '0.85rem', marginTop: '0.5rem' }}>+2% o'tgan oydan</div>
                    </div>
                    <div className="glass-card stat-card" style={{ padding: '1.5rem' }}>
                      <div className="stat-icon-wrapper purple" style={{ width: '48px', height: '48px', marginBottom: '0.5rem' }}><TrendingUp size={24} /></div>
                      <div className="stat-info">
                        <span className="stat-val">36 soat</span>
                        <span className="stat-label">Dars Soatlari</span>
                      </div>
                      <div className="stat-trend up" style={{ fontSize: '0.85rem', marginTop: '0.5rem' }}>Bu oydagi darslar</div>
                    </div>
                  </div>

                  <div className="glass-card" style={{ flex: 1, padding: '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '1.2rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '0.5rem' }}>
                      <BrainCircuit size={32} color="var(--primary)" />
                      <h3 style={{ margin: 0, fontSize: '1.3rem', fontWeight: '600' }}>AI Shaxsiy Maslahatlari</h3>
                    </div>
                    <p style={{ color: 'var(--text-muted)', lineHeight: '1.6', fontSize: '0.95rem', margin: 0 }}>
                      Sizning <strong>AI & Machine Learning</strong> guruhida o'quvchilar darslarni juda a'lo darajada o'zlashtirishmoqda.
                    </p>
                    <p style={{ color: 'var(--text-muted)', lineHeight: '1.6', fontSize: '0.95rem', margin: 0 }}>
                      💡 <strong>Tavsiya:</strong> Keyingi darsda Neyron tarmoqlari mavzusi bo'yicha amaliy laboratoriya ishini ko'proq qildirishni tavsiya etamiz. Bu o'quvchilarning tushunish koeffitsiyentini 15% ga oshiradi.
                    </p>
                  </div>
                </div>

                {/* AI Chat Interface */}
                <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 100px)', padding: '0', overflow: 'hidden' }}>
                  <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--glass-border)', display: 'flex', alignItems: 'center', gap: '1rem', background: 'rgba(0,0,0,0.2)' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--primary), var(--accent))', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <BrainCircuit size={20} color="white" />
                    </div>
                    <div>
                      <h3 style={{ fontSize: '1rem', margin: 0 }}>Nexus AI</h3>
                      <span style={{ fontSize: '0.8rem', color: 'var(--success)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}><div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--success)' }}></div> Onlayn</span>
                    </div>
                  </div>
                  
                  <div style={{ flex: 1, padding: '1.5rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {chatMessages.map(msg => (
                      <div key={msg.id} style={{ display: 'flex', justifyContent: msg.sender === 'user' ? 'flex-end' : 'flex-start' }}>
                        <div style={{ 
                          maxWidth: '80%', 
                          padding: '0.8rem 1.2rem', 
                          borderRadius: msg.sender === 'user' ? '18px 18px 0 18px' : '18px 18px 18px 0',
                          background: msg.sender === 'user' ? 'var(--primary)' : 'rgba(255,255,255,0.05)',
                          border: msg.sender === 'user' ? 'none' : '1px solid var(--glass-border)',
                          color: msg.sender === 'user' ? 'white' : 'var(--text-main)',
                          fontSize: '0.9rem',
                          lineHeight: '1.4'
                        }}>
                          {msg.text}
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <form onSubmit={handleSendMessage} style={{ padding: '1rem', borderTop: '1px solid var(--glass-border)', display: 'flex', gap: '0.5rem', background: 'rgba(0,0,0,0.2)' }}>
                    <input 
                      type="text" 
                      className="form-input" 
                      style={{ margin: 0, padding: '0.8rem 1rem', borderRadius: '20px' }} 
                      placeholder="Savolingizni yozing..." 
                      value={chatInput} 
                      onChange={e => setChatInput(e.target.value)} 
                    />
                    <button type="submit" className="btn" style={{ margin: 0, width: '45px', height: '45px', padding: 0, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
                    </button>
                  </form>
                </div>
              </div>
            )}

            {/* STUDENT LEARNING CLASSROOM & GAMIFIED QUIZZES */}
            {activeTab === 'learning' && (
              <div style={{ padding: '2rem 0' }}>
                {currentQuiz === null ? (
                  // QUIZ LIST VIEW
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    <div className="section-header">
                      <div>
                        <h2 className="section-title">{t('testTitle')}</h2>
                        <p className="section-subtitle">{t('testTitleSub')}</p>
                      </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' }}>
                      {availableQuizzes.map((quiz) => {
                        const isCompleted = !!completedQuizzes[quiz.id];
                        const completedData = completedQuizzes[quiz.id];
                        const titleText = lang === 'ru' ? quiz.titleRu : lang === 'en' ? quiz.titleEn : quiz.title;
                        const descText = lang === 'ru' ? quiz.descriptionRu : lang === 'en' ? quiz.descriptionEn : quiz.description;

                        return (
                          <div 
                            key={quiz.id} 
                            className="glass-card" 
                            style={{ 
                              padding: '2rem', 
                              display: 'flex', 
                              flexDirection: 'column', 
                              gap: '1.2rem', 
                              position: 'relative', 
                              overflow: 'hidden',
                              border: isCompleted ? '1px solid rgba(16, 185, 129, 0.3)' : '1px solid var(--glass-border)',
                              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
                            }}
                          >
                            {/* Accent blur bg effect */}
                            <div 
                              style={{ 
                                position: 'absolute', 
                                top: '-30px', 
                                right: '-30px', 
                                width: '100px', 
                                height: '100px', 
                                background: isCompleted 
                                  ? 'radial-gradient(circle, rgba(16, 185, 129, 0.15) 0%, transparent 70%)'
                                  : 'radial-gradient(circle, rgba(124, 58, 237, 0.15) 0%, transparent 70%)',
                                pointerEvents: 'none' 
                              }}
                            ></div>

                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                                <div style={{ 
                                  width: '40px', 
                                  height: '40px', 
                                  borderRadius: '12px', 
                                  background: isCompleted ? 'rgba(16, 185, 129, 0.1)' : 'rgba(124, 58, 237, 0.1)', 
                                  display: 'flex', 
                                  alignItems: 'center', 
                                  justifyContent: 'center',
                                  color: isCompleted ? 'var(--success)' : 'var(--primary)'
                                }}>
                                  {isCompleted ? <Award size={20} /> : <BrainCircuit size={20} />}
                                </div>
                                <h3 style={{ fontSize: '1.2rem', margin: 0, fontWeight: '700' }}>{titleText}</h3>
                              </div>
                              {isCompleted && (
                                <span style={{ 
                                  padding: '0.3rem 0.8rem', 
                                  background: 'rgba(16, 185, 129, 0.1)', 
                                  border: '1px solid rgba(16, 185, 129, 0.2)', 
                                  color: 'var(--success)', 
                                  borderRadius: '20px', 
                                  fontSize: '0.75rem', 
                                  fontWeight: '700' 
                                }}>
                                  {lang === 'uz' ? 'Bajarildi' : lang === 'ru' ? 'Выполнено' : 'Completed'}
                                </span>
                              )}
                            </div>

                            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.5', margin: 0 }}>
                              {descText}
                            </p>

                            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '0.5rem' }}>
                              <span className="day-tag" style={{ fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                                <FileText size={14} /> {quiz.questions.length} {t('questionsCount')}
                              </span>
                              <span className="day-tag" style={{ fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.3rem', borderColor: '#ff8c00', color: '#ff8c00' }}>
                                <Coins size={14} color="#ff8c00" /> +{quiz.questions.length * 2} {t('coinsLabel')}
                              </span>
                            </div>

                            {isCompleted && completedData && (
                              <div style={{ 
                                padding: '1rem', 
                                background: 'rgba(16, 185, 129, 0.05)', 
                                borderRadius: '12px', 
                                border: '1px solid rgba(16, 185, 129, 0.1)',
                                display: 'flex', 
                                justifyContent: 'space-between', 
                                alignItems: 'center',
                                fontSize: '0.85rem'
                              }}>
                                <span style={{ color: 'var(--text-muted)' }}>{t('tableRating')}:</span>
                                <span style={{ fontWeight: '700', color: 'var(--success)' }}>
                                  {completedData.score} / {completedData.max} ({Math.round((completedData.score / completedData.max) * 100)}%)
                                </span>
                              </div>
                            )}

                            <button 
                              className="btn" 
                              style={{ 
                                width: '100%', 
                                marginTop: '1rem',
                                background: isCompleted ? 'rgba(255,255,255,0.05)' : 'var(--primary)',
                                color: isCompleted ? 'var(--text-main)' : 'white',
                                border: isCompleted ? '1px solid var(--glass-border)' : 'none',
                                boxShadow: isCompleted ? 'none' : 'var(--glow-primary)'
                              }}
                              onClick={() => {
                                setCurrentQuiz(quiz);
                                setCurrentQuestionIndex(0);
                                setSelectedAnswers({});
                                setIsQuizFinished(false);
                                setQuizScore(0);
                                setEarnedCoinsVal(0);
                              }}
                            >
                              {isCompleted ? (lang === 'uz' ? 'Qayta topshirish' : lang === 'ru' ? 'Пройти снова' : 'Retake Quiz') : t('startTest')}
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ) : isQuizFinished ? (
                  // QUIZ FINISHED RESULTS SCREEN
                  <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
                    <div 
                      className="glass-card fade-in" 
                      style={{ 
                        padding: '3rem', 
                        maxWidth: '500px', 
                        width: '100%', 
                        textAlign: 'center', 
                        display: 'flex', 
                        flexDirection: 'column', 
                        alignItems: 'center', 
                        gap: '1.5rem',
                        position: 'relative',
                        overflow: 'hidden',
                        border: '1px solid rgba(124, 58, 237, 0.3)',
                        boxShadow: '0 8px 32px rgba(124, 58, 237, 0.15)'
                      }}
                    >
                      <div 
                        style={{ 
                          position: 'absolute', 
                          top: '-100px', 
                          left: '-100px', 
                          width: '300px', 
                          height: '300px', 
                          background: 'radial-gradient(circle, rgba(124, 58, 237, 0.1) 0%, transparent 60%)',
                          pointerEvents: 'none' 
                        }}
                      ></div>

                      <div style={{ 
                        width: '80px', 
                        height: '80px', 
                        borderRadius: '50%', 
                        background: 'rgba(16, 185, 129, 0.1)', 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center', 
                        color: 'var(--success)',
                        boxShadow: '0 0 20px rgba(16, 185, 129, 0.2)',
                        marginBottom: '1rem'
                      }}>
                        <Award size={40} />
                      </div>

                      <h2 style={{ fontSize: '1.8rem', fontWeight: '800', margin: 0 }}>{t('quizFinished')}</h2>
                      <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', margin: 0 }}>
                        {lang === 'ru' ? 'Вы успешно ответили на все вопросы теста.' : lang === 'en' ? 'You have successfully answered all the questions.' : 'Siz test savollariga muvaffaqiyatli javob berdingiz.'}
                      </p>

                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', width: '100%', marginTop: '1rem' }}>
                        {/* Score representation */}
                        <div style={{ padding: '1.2rem', background: 'rgba(255,255,255,0.02)', border: '1px solid var(--glass-border)', borderRadius: '16px' }}>
                          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.3rem' }}>{t('correctAnswers')}</span>
                          <span style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--success)' }}>
                            {quizScore} / {currentQuiz.questions.length}
                          </span>
                        </div>
                        
                        {/* Earned coins representation */}
                        <div style={{ 
                          padding: '1.2rem', 
                          background: earnedCoinsVal > 0 ? 'rgba(255, 140, 0, 0.05)' : 'rgba(255,255,255,0.02)', 
                          border: earnedCoinsVal > 0 ? '1px solid rgba(255, 140, 0, 0.2)' : '1px solid var(--glass-border)', 
                          borderRadius: '16px',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}>
                          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.3rem' }}>{t('earnedCoins')}</span>
                          <span style={{ fontSize: '1.5rem', fontWeight: '800', color: '#ff8c00', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                            <Coins size={18} color="#ff8c00" /> +{earnedCoinsVal}
                          </span>
                        </div>
                      </div>

                      <button 
                        className="btn" 
                        style={{ width: '100%', marginTop: '1.5rem' }} 
                        onClick={() => setCurrentQuiz(null)}
                      >
                        {t('backToClassroom')}
                      </button>
                    </div>
                  </div>
                ) : (
                  // ACTIVE TEST SOLVING WIZARD
                  (() => {
                    const totalQuestions = currentQuiz.questions.length;
                    const questionObj = currentQuiz.questions[currentQuestionIndex];
                    const questionText = lang === 'ru' ? questionObj.questionRu || questionObj.question : lang === 'en' ? questionObj.questionEn || questionObj.question : questionObj.question;
                    const isLastQuestion = currentQuestionIndex === totalQuestions - 1;
                    const progressPercent = ((currentQuestionIndex + 1) / totalQuestions) * 100;
                    const selectedOption = selectedAnswers[currentQuestionIndex];

                    const handleSelectOption = (idx) => {
                      setSelectedAnswers({
                        ...selectedAnswers,
                        [currentQuestionIndex]: idx
                      });
                    };

                    const handleNext = () => {
                      if (selectedOption === undefined) return;

                      if (isLastQuestion) {
                        // Compute score & coins reward
                        let correctCount = 0;
                        currentQuiz.questions.forEach((q, idx) => {
                          if (selectedAnswers[idx] === q.answerIndex) {
                            correctCount++;
                          }
                        });

                        // Earn exactly 2 coins per correct answer
                        const earnedCoins = correctCount * 2;

                        // Update states
                        setQuizScore(correctCount);
                        setEarnedCoinsVal(earnedCoins);
                        setIsQuizFinished(true);

                        // Save completed quiz
                        setCompletedQuizzes({
                          ...completedQuizzes,
                          [currentQuiz.id]: { score: correctCount, max: totalQuestions, earnedCoins }
                        });

                        // Award coins to students array
                        if (earnedCoins > 0) {
                          setStudents(prev => prev.map(s => {
                            if (s.name && user?.username && (s.name.toLowerCase() === user.username.toLowerCase() || (user.username.toLowerCase() === 'student' && s.id === 7))) {
                              return { ...s, coins: (s.coins || 0) + earnedCoins };
                            }
                            return s;
                          }));
                        }
                        // Clear notifications of type test_reminder
                        setNotifications(prev => prev.filter(n => n.type !== 'test_reminder'));
                      } else {
                        setCurrentQuestionIndex(currentQuestionIndex + 1);
                      }
                    };

                    const handlePrev = () => {
                      if (currentQuestionIndex > 0) {
                        setCurrentQuestionIndex(currentQuestionIndex - 1);
                      }
                    };

                    return (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', maxWidth: '800px', margin: '0 auto' }}>
                        {/* Header bar of the quiz */}
                        <div className="glass-card" style={{ padding: '1.5rem 2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div>
                              <span style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: '700', textTransform: 'uppercase' }}>
                                {lang === 'ru' ? currentQuiz.titleRu : lang === 'en' ? currentQuiz.titleEn : currentQuiz.title}
                              </span>
                              <h3 style={{ fontSize: '1.2rem', margin: '0.2rem 0 0 0', fontWeight: '700' }}>
                                {t('question')} {currentQuestionIndex + 1} / {totalQuestions}
                              </h3>
                            </div>
                            <button 
                              className="btn" 
                              style={{ 
                                padding: '0.5rem 1rem', 
                                background: 'rgba(239, 68, 68, 0.1)', 
                                border: '1px solid rgba(239, 68, 68, 0.2)', 
                                color: '#ef4444', 
                                margin: 0,
                                fontSize: '0.85rem',
                                boxShadow: 'none'
                              }}
                              onClick={() => setCurrentQuiz(null)}
                            >
                              {lang === 'uz' ? 'Chiqish' : lang === 'ru' ? 'Выйти' : 'Quit'}
                            </button>
                          </div>

                          {/* Progress bar container */}
                          <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.06)', borderRadius: '4px', overflow: 'hidden' }}>
                            <div 
                              style={{ 
                                width: `${progressPercent}%`, 
                                height: '100%', 
                                background: 'linear-gradient(90deg, var(--primary), var(--secondary))',
                                borderRadius: '4px',
                                transition: 'width 0.4s cubic-bezier(0.4, 0, 0.2, 1)' 
                              }}
                            ></div>
                          </div>
                        </div>

                        {/* Question itself */}
                        <div className="glass-card" style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                          <h4 style={{ fontSize: '1.25rem', lineHeight: '1.6', margin: 0, fontWeight: '600' }}>
                            {questionText}
                          </h4>

                          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {questionObj.options.map((option, idx) => {
                              const isSelected = selectedOption === idx;
                              return (
                                <button
                                  key={idx}
                                  onClick={() => handleSelectOption(idx)}
                                  style={{
                                    width: '100%',
                                    padding: '1.2rem 1.5rem',
                                    background: isSelected ? 'rgba(124, 58, 237, 0.08)' : 'rgba(255,255,255,0.02)',
                                    border: isSelected ? '2px solid var(--primary)' : '1px solid var(--glass-border)',
                                    borderRadius: '16px',
                                    textAlign: 'left',
                                    color: 'var(--text-main)',
                                    fontSize: '0.95rem',
                                    cursor: 'pointer',
                                    transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '1rem',
                                    transform: isSelected ? 'translateY(-2px)' : 'none',
                                    boxShadow: isSelected ? 'var(--glow-primary)' : 'none'
                                  }}
                                >
                                  {/* custom radio circle indicator */}
                                  <div style={{
                                    width: '20px',
                                    height: '20px',
                                    borderRadius: '50%',
                                    border: `2px solid ${isSelected ? 'var(--primary)' : 'var(--text-muted)'}`,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    flexShrink: 0
                                  }}>
                                    {isSelected && <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: 'var(--primary)' }}></div>}
                                  </div>
                                  <span>{option}</span>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Navigation controls */}
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <button
                            className="btn"
                            disabled={currentQuestionIndex === 0}
                            style={{
                              background: 'rgba(255,255,255,0.05)',
                              border: '1px solid var(--glass-border)',
                              color: currentQuestionIndex === 0 ? 'var(--text-muted)' : 'var(--text-main)',
                              margin: 0,
                              boxShadow: 'none',
                              opacity: currentQuestionIndex === 0 ? 0.4 : 1,
                              cursor: currentQuestionIndex === 0 ? 'not-allowed' : 'pointer'
                            }}
                            onClick={handlePrev}
                          >
                            &larr; {t('prevQuestion')}
                          </button>

                          <button
                            className="btn"
                            disabled={selectedOption === undefined}
                            style={{
                              background: selectedOption === undefined ? 'rgba(255,255,255,0.02)' : 'var(--primary)',
                              color: selectedOption === undefined ? 'var(--text-muted)' : 'white',
                              border: selectedOption === undefined ? '1px solid var(--glass-border)' : 'none',
                              margin: 0,
                              boxShadow: selectedOption === undefined ? 'none' : 'var(--glow-primary)',
                              opacity: selectedOption === undefined ? 0.5 : 1,
                              cursor: selectedOption === undefined ? 'not-allowed' : 'pointer'
                            }}
                            onClick={handleNext}
                          >
                            {isLastQuestion ? t('submitTest') : t('nextQuestion')} &rarr;
                          </button>
                        </div>
                      </div>
                    );
                  })()
                )}
              </div>
            )}

            {/* TEACHER MY-COURSES TAB */}
            {activeTab === 'my-courses' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                {groupToast && (
                  <div className="glass-card fade-in" style={{ padding: '1rem 1.5rem', background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.3)', color: 'var(--success)', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '0.8rem', fontWeight: '600' }}>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--success)' }}></div>
                    {groupToast}
                  </div>
                )}

                {selectedGroup === null ? (
                  <>
                    <div className="section-header">
                      <div>
                        <h2 className="section-title">Mening Guruhlarim</h2>
                        <p className="section-subtitle">Siz dars o'tadigan faol o'quv guruhlari va kurs dasturlari</p>
                      </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' }}>
                      <div className="glass-card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.2rem', position: 'relative', overflow: 'hidden' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                          <div>
                            <span style={{ fontSize: '0.8rem', color: 'var(--accent)', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Frontend Development</span>
                            <h3 style={{ fontSize: '1.4rem', margin: '0.2rem 0 0.5rem 0', fontWeight: '700' }}>React Frontend</h3>
                          </div>
                          <span style={{ padding: '0.3rem 0.8rem', background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.2)', color: 'var(--success)', borderRadius: '20px', fontSize: '0.8rem', fontWeight: '600' }}>Online Room A</span>
                        </div>
                        <div style={{ display: 'flex', gap: '0.8rem', flexWrap: 'wrap' }}>
                          <span className="day-tag">Dush / Chor / Jum</span>
                          <span className="day-tag" style={{ borderColor: 'var(--primary)', color: 'var(--primary)' }}>14:00 - 15:30</span>
                          <span className="day-tag" style={{ borderColor: 'var(--accent)', color: 'var(--accent)' }}>18 ta talaba</span>
                        </div>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.6', margin: 0 }}>
                          Zamonaviy React frameworki, komponentlar arxitekturasi, Context API, Redux Toolkit, hooks va Next.js asoslari bo'yicha amaliy darslar guruhi.
                        </p>
                        <button className="btn" style={{ width: '100%', marginTop: '1rem' }} onClick={() => setSelectedGroup('react-frontend')}>
                          Guruhni Boshqarish
                        </button>
                      </div>

                      <div className="glass-card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.2rem', position: 'relative', overflow: 'hidden' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                          <div>
                            <span style={{ fontSize: '0.8rem', color: 'var(--accent)', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Artificial Intelligence</span>
                            <h3 style={{ fontSize: '1.4rem', margin: '0.2rem 0 0.5rem 0', fontWeight: '700' }}>AI & Machine Learning</h3>
                          </div>
                          <span style={{ padding: '0.3rem 0.8rem', background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.2)', color: 'var(--success)', borderRadius: '20px', fontSize: '0.8rem', fontWeight: '600' }}>Offline Room 4</span>
                        </div>
                        <div style={{ display: 'flex', gap: '0.8rem', flexWrap: 'wrap' }}>
                          <span className="day-tag">Sesh / Pay / Shan</span>
                          <span className="day-tag" style={{ borderColor: 'var(--primary)', color: 'var(--primary)' }}>18:30 - 20:00</span>
                          <span className="day-tag" style={{ borderColor: 'var(--accent)', color: 'var(--accent)' }}>12 ta talaba</span>
                        </div>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.6', margin: 0 }}>
                          Sun'iy intellekt asoslari, Machine Learning algoritmlari, regression va klassifikatsiya modellari, chuqur neyron tarmoqlarini yaratish kursi.
                        </p>
                        <button className="btn" style={{ width: '100%', marginTop: '1rem' }} onClick={() => setSelectedGroup('ai-ml')}>
                          Guruhni Boshqarish
                        </button>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <button className="btn" style={{ width: 'fit-content', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', display: 'flex', alignItems: 'center', gap: '0.5rem', margin: 0, boxShadow: 'none' }} onClick={() => setSelectedGroup(null)}>
                      &larr; Guruhlarga Qaytish
                    </button>

                    <div className="section-header" style={{ marginTop: '0.5rem' }}>
                      <div>
                        <h2 className="section-title">{selectedGroup === 'react-frontend' ? 'React Frontend' : 'AI & Machine Learning'} Boshqaruvi</h2>
                        <p className="section-subtitle">{selectedGroup === 'react-frontend' ? 'Online Room A' : 'Offline Room 4'} • Bugungi mavzular va davomatni boshqarish</p>
                      </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: '2rem' }}>
                      {/* Attendance checklist column */}
                      <div className="glass-card" style={{ padding: '2rem' }}>
                        <h3 style={{ fontSize: '1.2rem', marginBottom: '1.2rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: '700' }}>
                          <Users size={20} color="var(--primary)" /> Bugungi Davomat
                        </h3>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '1.5rem' }}>
                          Darsda qatnashayotgan talabalar yoniga belgi qo'ying va dars yakunida davomatni saqlang:
                        </p>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', marginBottom: '2rem' }}>
                          {students.filter(s => {
                            if (selectedGroup === 'react-frontend') {
                              return s.group === 'Frontend React B1';
                            } else {
                              return s.group === 'AI & Machine Learning';
                            }
                          }).map((s) => {
                            const studentKey = `${selectedGroup}-${s.id}`;
                            return (
                              <div key={s.id} style={{ padding: '1rem', background: 'rgba(255,255,255,0.02)', border: '1px solid var(--glass-border)', borderRadius: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                  <div className="avatar" style={{ width: '32px', height: '32px', fontSize: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{s.avatar || s.name[0]}</div>
                                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                                    <span style={{ fontWeight: '600' }}>{s.name}</span>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', color: '#ff8c00', fontSize: '0.8rem', fontWeight: '700', marginTop: '0.1rem' }}>
                                      <Coins size={12} color="#ff8c00" />
                                      <span>{s.coins || 0}</span>
                                    </div>
                                  </div>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1.2rem' }}>
                                  {/* Teacher Coin adjustment buttons */}
                                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                                    <button 
                                      className="premium-icon-btn" 
                                      style={{ width: '28px', height: '28px', fontSize: '0.8rem', background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', border: '1px solid rgba(239, 68, 68, 0.2)', padding: 0 }}
                                      onClick={() => {
                                        setStudents(students.map(st => st.id === s.id ? { ...st, coins: Math.max(0, (st.coins || 0) - 5) } : st));
                                      }}
                                    >
                                      -5
                                    </button>
                                    <button 
                                      className="premium-icon-btn" 
                                      style={{ width: '28px', height: '28px', fontSize: '0.8rem', background: 'rgba(16, 185, 129, 0.1)', color: 'var(--success)', border: '1px solid rgba(16, 185, 129, 0.2)', padding: 0 }}
                                      onClick={() => {
                                        setStudents(students.map(st => st.id === s.id ? { ...st, coins: (st.coins || 0) + 5 } : st));
                                      }}
                                    >
                                      +5
                                    </button>
                                  </div>
                                  <input 
                                    type="checkbox" 
                                    style={{ width: '20px', height: '20px', cursor: 'pointer' }}
                                    checked={attendanceList[studentKey] !== false}
                                    onChange={(e) => setAttendanceList({...attendanceList, [studentKey]: e.target.checked})}
                                  />
                                </div>
                              </div>
                            );
                          })}
                        </div>

                        <button className="btn" style={{ width: '100%' }} onClick={() => {
                          setGroupToast(t('toastAttendanceSavedSuccess'));
                          setNotifications(prev => prev.filter(n => n.type !== 'attendance_reminder'));
                          setTimeout(() => setGroupToast(''), 4000);
                        }}>
                          {t('btnSaveAttendance')}
                        </button>
                      </div>

                      {/* Lessons History column */}
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                        {/* Add new lesson form */}
                        <div className="glass-card" style={{ padding: '2rem' }}>
                          <h3 style={{ fontSize: '1.2rem', marginBottom: '1.2rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: '700' }}>
                            <PlusCircle size={20} color="var(--primary)" /> Yangi Mavzu Qo'shish
                          </h3>
                          <div className="form-group" style={{ marginBottom: '1rem' }}>
                            <label>Dars Mavzusi</label>
                            <input 
                              type="text" 
                              className="form-input" 
                              placeholder="Masalan: Context API va Redux bilan ishlash" 
                              value={newLessonTopic}
                              onChange={e => setNewLessonTopic(e.target.value)}
                            />
                          </div>
                          <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                            <label>Uyga Vazifa</label>
                            <input 
                              type="text" 
                              className="form-input" 
                              placeholder="Vazifa tafsilotlarini yozing..." 
                              value={newLessonHomework}
                              onChange={e => setNewLessonHomework(e.target.value)}
                            />
                          </div>
                          <button className="btn" style={{ width: '100%', margin: 0 }} onClick={() => {
                            if (!newLessonTopic) return;
                            const newLesson = {
                              id: Date.now(),
                              title: newLessonTopic,
                              date: new Date().toLocaleDateString('uz-UZ'),
                              homework: newLessonHomework || 'Amaliy dars vazifasi'
                            };
                            setLessonsHistory({
                              ...lessonsHistory,
                              [selectedGroup]: [...lessonsHistory[selectedGroup], newLesson]
                            });
                            setNewLessonTopic('');
                            setNewLessonHomework('');
                            setGroupToast("Yangi dars mavzusi va uy vazifasi guruh tarixiga qo'shildi! 🚀");
                            setTimeout(() => setGroupToast(''), 4000);
                          }}>
                            Darsni Ro'yxatga Qo'shish
                          </button>
                        </div>

                        {/* Lessons History */}
                        <div className="glass-card" style={{ padding: '2rem' }}>
                          <h3 style={{ fontSize: '1.2rem', marginBottom: '1.2rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: '700' }}>
                            <Clock size={20} color="var(--accent)" /> O'tilgan Darslar Tarixi
                          </h3>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxHeight: '350px', overflowY: 'auto' }}>
                            {lessonsHistory[selectedGroup].map((lesson, idx) => (
                              <div key={lesson.id} style={{ padding: '1rem', background: 'rgba(255,255,255,0.01)', border: '1px solid var(--glass-border)', borderRadius: '12px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.3rem' }}>
                                  <h4 style={{ fontSize: '0.95rem', margin: 0, fontWeight: '700' }}>{idx + 1}. {lesson.title}</h4>
                                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{lesson.date}</span>
                                </div>
                                <p style={{ fontSize: '0.8rem', color: 'var(--accent)', margin: 0 }}><strong>Uyga vazifa:</strong> {lesson.homework}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
          {isAddTeacherModalOpen && (
            <div className="modal-overlay" onClick={() => setIsAddTeacherModalOpen(false)}>
              <div className="modal-content fade-in" onClick={e => e.stopPropagation()} style={{ borderRadius: '20px' }}>
                <div className="modal-header">
                  <h3>Ustoz Qo'shish</h3>
                  <button className="close-btn" onClick={() => setIsAddTeacherModalOpen(false)}>&times;</button>
                </div>
                <form onSubmit={(e) => {
                  e.preventDefault();
                  setTeachers([...teachers, { id: Date.now(), name: newTeacher.name, subject: newTeacher.subject, username: newTeacher.username, status: 'active' }]);
                  setIsAddTeacherModalOpen(false);
                  setNewTeacher({ name: '', subject: '', username: '', salary: '', experience: '', contact: '' });
                }}>
                  <div className="form-grid-2">
                    <div className="form-group">
                      <label>F.I.SH</label>
                      <input type="text" className="form-input" required placeholder="To'liq ism" value={newTeacher.name} onChange={e => setNewTeacher({...newTeacher, name: e.target.value})} />
                    </div>
                    <div className="form-group">
                      <label>Mutaxassislik (Fan)</label>
                      <input type="text" className="form-input" required placeholder="Masalan: Frontend Expert" value={newTeacher.subject} onChange={e => setNewTeacher({...newTeacher, subject: e.target.value})} />
                    </div>
                    <div className="form-group">
                      <label>Username</label>
                      <input type="text" className="form-input" required placeholder="username" value={newTeacher.username} onChange={e => setNewTeacher({...newTeacher, username: e.target.value})} />
                    </div>
                    <div className="form-group">
                      <label>Aloqa uchun</label>
                      <input type="text" className="form-input" placeholder="+998..." value={newTeacher.contact} onChange={e => setNewTeacher({...newTeacher, contact: e.target.value})} />
                    </div>
                    <div className="form-group">
                      <label>Tajribasi (Yil)</label>
                      <input type="number" className="form-input" placeholder="3" value={newTeacher.experience} onChange={e => setNewTeacher({...newTeacher, experience: e.target.value})} />
                    </div>
                    <div className="form-group">
                      <label>Maosh ($)</label>
                      <input type="number" className="form-input" placeholder="1000" value={newTeacher.salary} onChange={e => setNewTeacher({...newTeacher, salary: e.target.value})} />
                    </div>
                  </div>
                  <div className="form-group" style={{ marginTop: '1rem' }}>
                    <label>Profil Rasmi</label>
                    <input type="file" className="form-input" accept="image/*" style={{ padding: '0.5rem' }} />
                  </div>
                  <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                    <button type="button" className="btn" style={{ background: 'rgba(255,255,255,0.05)', color: 'white', border: '1px solid var(--glass-border)', boxShadow: 'none' }} onClick={() => setIsAddTeacherModalOpen(false)}>Bekor Qilish</button>
                    <button type="submit" className="btn" style={{ marginTop: '0' }}>Saqlash</button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {isEditTeacherModalOpen && editingTeacher && (
            <div className="modal-overlay" onClick={() => setIsEditTeacherModalOpen(false)}>
              <div className="modal-content fade-in" onClick={e => e.stopPropagation()} style={{ borderRadius: '20px' }}>
                <div className="modal-header">
                  <h3>Ustozni Tahrirlash</h3>
                  <button className="close-btn" onClick={() => setIsEditTeacherModalOpen(false)}>&times;</button>
                </div>
                <form onSubmit={(e) => {
                  e.preventDefault();
                  setTeachers(teachers.map(t => t.id === editingTeacher.id ? editingTeacher : t));
                  setIsEditTeacherModalOpen(false);
                  setEditingTeacher(null);
                }}>
                  <div className="form-grid-2">
                    <div className="form-group">
                      <label>F.I.SH</label>
                      <input type="text" className="form-input" required placeholder="To'liq ism" value={editingTeacher.name} onChange={e => setEditingTeacher({...editingTeacher, name: e.target.value})} />
                    </div>
                    <div className="form-group">
                      <label>Mutaxassislik (Fan)</label>
                      <input type="text" className="form-input" required placeholder="Masalan: Frontend Expert" value={editingTeacher.subject} onChange={e => setEditingTeacher({...editingTeacher, subject: e.target.value})} />
                    </div>
                    <div className="form-group">
                      <label>Username (Login)</label>
                      <input type="text" className="form-input" required placeholder="username" value={editingTeacher.username} onChange={e => setEditingTeacher({...editingTeacher, username: e.target.value})} />
                    </div>
                    <div className="form-group">
                      <label>Parol</label>
                      <input type="text" className="form-input" placeholder="Parolni kiriting..." value={editingTeacher.password || ''} onChange={e => setEditingTeacher({...editingTeacher, password: e.target.value})} />
                    </div>
                    <div className="form-group">
                      <label>Aloqa uchun</label>
                      <input type="text" className="form-input" placeholder="+998..." value={editingTeacher.contact || ''} onChange={e => setEditingTeacher({...editingTeacher, contact: e.target.value})} />
                    </div>
                    <div className="form-group">
                      <label>Tajribasi (Yil)</label>
                      <input type="number" className="form-input" placeholder="3" value={editingTeacher.experience || ''} onChange={e => setEditingTeacher({...editingTeacher, experience: e.target.value})} />
                    </div>
                    <div className="form-group">
                      <label>Maosh ($)</label>
                      <input type="number" className="form-input" placeholder="1000" value={editingTeacher.salary || ''} onChange={e => setEditingTeacher({...editingTeacher, salary: e.target.value})} />
                    </div>
                  </div>
                  <div className="form-group" style={{ marginTop: '1rem' }}>
                    <label>Profil Rasmi</label>
                    <input type="file" className="form-input" accept="image/*" style={{ padding: '0.5rem' }} />
                  </div>
                  <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                    <button type="button" className="btn" style={{ background: 'rgba(255,255,255,0.05)', color: 'white', border: '1px solid var(--glass-border)', boxShadow: 'none' }} onClick={() => setIsEditTeacherModalOpen(false)}>Bekor Qilish</button>
                    <button type="submit" className="btn" style={{ marginTop: '0' }}>Saqlash</button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {isUserDetailsModalOpen && selectedUserDetails && (
            <div className="modal-overlay" onClick={() => setIsUserDetailsModalOpen(false)}>
              <div className="modal-content fade-in" onClick={e => e.stopPropagation()} style={{ borderRadius: '20px', maxWidth: '400px' }}>
                <div className="modal-header">
                  <h3>{selectedUserDetails.roleType} Ma'lumotlari</h3>
                  <button className="close-btn" onClick={() => setIsUserDetailsModalOpen(false)}>&times;</button>
                </div>
                <div style={{ padding: '1rem 0' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
                    <div className="avatar" style={{ width: '64px', height: '64px', fontSize: '2rem', background: 'linear-gradient(135deg, var(--primary), var(--accent))', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{selectedUserDetails.avatar || selectedUserDetails.name[0]}</div>
                    <div>
                      <h3 style={{ fontSize: '1.2rem', margin: 0 }}>{selectedUserDetails.name}</h3>
                      <span style={{ color: 'var(--text-muted)' }}>{selectedUserDetails.subject || selectedUserDetails.group || selectedUserDetails.roleType}</span>
                    </div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {selectedUserDetails.username && (
                      <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.5rem' }}>
                        <span style={{ color: 'var(--text-muted)' }}>Login (Username):</span>
                        <span style={{ fontWeight: '500' }}>{selectedUserDetails.username}</span>
                      </div>
                    )}
                    {selectedUserDetails.password && (
                      <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.5rem' }}>
                        <span style={{ color: 'var(--text-muted)' }}>Parol:</span>
                        <span style={{ fontWeight: '500' }}>{selectedUserDetails.password}</span>
                      </div>
                    )}
                    {selectedUserDetails.phone && (
                      <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.5rem' }}>
                        <span style={{ color: 'var(--text-muted)' }}>Telefon:</span>
                        <span style={{ fontWeight: '500' }}>{selectedUserDetails.phone}</span>
                      </div>
                    )}
                    {selectedUserDetails.contact && (
                      <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.5rem' }}>
                        <span style={{ color: 'var(--text-muted)' }}>Aloqa:</span>
                        <span style={{ fontWeight: '500' }}>{selectedUserDetails.contact}</span>
                      </div>
                    )}
                    {selectedUserDetails.score !== undefined && (
                      <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.5rem' }}>
                        <span style={{ color: 'var(--text-muted)' }}>Reyting:</span>
                        <span style={{ fontWeight: '500', color: 'var(--success)' }}>{selectedUserDetails.score}%</span>
                      </div>
                    )}
                    {selectedUserDetails.experience && (
                      <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.5rem' }}>
                        <span style={{ color: 'var(--text-muted)' }}>Tajriba:</span>
                        <span style={{ fontWeight: '500' }}>{selectedUserDetails.experience} yil</span>
                      </div>
                    )}
                    {selectedUserDetails.salary && (
                      <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.5rem' }}>
                        <span style={{ color: 'var(--text-muted)' }}>Maosh:</span>
                        <span style={{ fontWeight: '500' }}>${selectedUserDetails.salary}</span>
                      </div>
                    )}
                    {selectedUserDetails.status && (
                      <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.5rem' }}>
                        <span style={{ color: 'var(--text-muted)' }}>Status:</span>
                        <span style={{ fontWeight: '500', color: 'var(--success)' }}>{selectedUserDetails.status === 'active' ? 'Aktiv' : selectedUserDetails.status}</span>
                      </div>
                    )}
                    {selectedUserDetails.score !== undefined && (
                      <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.5rem' }}>
                        <span style={{ color: 'var(--text-muted)' }}>Tangalar (Coins):</span>
                        <span style={{ fontWeight: '800', color: '#ff8c00', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                          <Coins size={16} color="#ff8c00" /> {selectedUserDetails.coins || 0}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* ADMIN COIN MANAGEMENT */}
                  {selectedUserDetails.score !== undefined && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', borderTop: '1px solid var(--glass-border)', paddingTop: '1.2rem', marginTop: '1.2rem' }}>
                      <span style={{ fontWeight: '700', fontSize: '0.9rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                        {t('manageCoins')}
                      </span>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <button 
                          className="btn" 
                          style={{ 
                            padding: '0.5rem 1rem', 
                            background: 'rgba(239, 68, 68, 0.1)', 
                            border: '1px solid rgba(239, 68, 68, 0.2)', 
                            color: '#ef4444', 
                            margin: 0,
                            fontSize: '0.85rem',
                            boxShadow: 'none',
                            fontWeight: '700'
                          }}
                          onClick={() => {
                            const updatedCoins = Math.max(0, (selectedUserDetails.coins || 0) - 10);
                            setSelectedUserDetails({ ...selectedUserDetails, coins: updatedCoins });
                            setStudents(students.map(s => s.id === selectedUserDetails.id ? { ...s, coins: updatedCoins } : s));
                          }}
                        >
                          -10
                        </button>
                        
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#ff8c00', fontWeight: '800', fontSize: '1.2rem', minWidth: '60px', justifyContent: 'center' }}>
                          <Coins size={18} color="#ff8c00" />
                          <span>{selectedUserDetails.coins || 0}</span>
                        </div>

                        <button 
                          className="btn" 
                          style={{ 
                            padding: '0.5rem 1rem', 
                            background: 'rgba(16, 185, 129, 0.1)', 
                            border: '1px solid rgba(16, 185, 129, 0.2)', 
                            color: 'var(--success)', 
                            margin: 0,
                            fontSize: '0.85rem',
                            boxShadow: 'none',
                            fontWeight: '700'
                          }}
                          onClick={() => {
                            const updatedCoins = (selectedUserDetails.coins || 0) + 10;
                            setSelectedUserDetails({ ...selectedUserDetails, coins: updatedCoins });
                            setStudents(students.map(s => s.id === selectedUserDetails.id ? { ...s, coins: updatedCoins } : s));
                          }}
                        >
                          +10
                        </button>
                      </div>
                    </div>
                  )}
                </div>
                <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'flex-end' }}>
                  <button className="btn" onClick={() => setIsUserDetailsModalOpen(false)}>Yopish</button>
                </div>
              </div>
            </div>
          )}

          {isAddStudentModalOpen && (
            <div className="modal-overlay" onClick={() => setIsAddStudentModalOpen(false)}>
              <div className="modal-content fade-in" onClick={e => e.stopPropagation()} style={{ borderRadius: '20px' }}>
                <div className="modal-header">
                  <h3>Yangi Talaba Qo'shish</h3>
                  <button className="close-btn" onClick={() => setIsAddStudentModalOpen(false)}>&times;</button>
                </div>
                <form onSubmit={(e) => {
                  e.preventDefault();
                  setStudents([...students, { id: Date.now(), name: newStudent.name, group: newStudent.group, phone: newStudent.phone, score: 0 }]);
                  setIsAddStudentModalOpen(false);
                  setNewStudent({ name: '', phone: '', email: '', password: '', group: '', course: '', attendance: 'Present', payment: 'Paid' });
                }}>
                  <div className="form-grid-2">
                    <div className="form-group">
                      <label>F.I.SH</label>
                      <input type="text" className="form-input" required placeholder="To'liq ism" value={newStudent.name} onChange={e => setNewStudent({...newStudent, name: e.target.value})} />
                    </div>
                    <div className="form-group">
                      <label>Telefon Raqam</label>
                      <input type="text" className="form-input" required placeholder="+998..." value={newStudent.phone} onChange={e => setNewStudent({...newStudent, phone: e.target.value})} />
                    </div>
                    <div className="form-group">
                      <label>Login</label>
                      <input type="text" className="form-input" placeholder="login_name" value={newStudent.email} onChange={e => setNewStudent({...newStudent, email: e.target.value})} />
                    </div>
                    <div className="form-group">
                      <label>Parol</label>
                      <input type="password" className="form-input" placeholder="••••••••" value={newStudent.password} onChange={e => setNewStudent({...newStudent, password: e.target.value})} />
                    </div>
                    <div className="form-group">
                      <label>Guruh</label>
                      <select className="form-input" value={newStudent.group} onChange={e => setNewStudent({...newStudent, group: e.target.value})}>
                        <option value="">Tanlang</option>
                        {groups.map(g => <option key={g.id} value={g.name}>{g.name}</option>)}
                      </select>
                    </div>
                    <div className="form-group">
                      <label>Kurs</label>
                      <select className="form-input" value={newStudent.course} onChange={e => setNewStudent({...newStudent, course: e.target.value})}>
                        <option value="">Tanlang</option>
                        <option value="Frontend">Frontend</option>
                        <option value="Backend">Backend</option>
                        <option value="AI">AI</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>To'lov Holati</label>
                      <select className="form-input" value={newStudent.payment} onChange={e => setNewStudent({...newStudent, payment: e.target.value})}>
                        <option value="Paid">To'langan</option>
                        <option value="Unpaid">To'lanmagan</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>Davomat Holati</label>
                      <select className="form-input" value={newStudent.attendance} onChange={e => setNewStudent({...newStudent, attendance: e.target.value})}>
                        <option value="Present">Qatnashmoqda</option>
                        <option value="Absent">Qatnashmayapti</option>
                      </select>
                    </div>
                  </div>
                  <div className="form-group" style={{ marginTop: '1rem' }}>
                    <label>Profil Rasmi</label>
                    <input type="file" className="form-input" accept="image/*" style={{ padding: '0.5rem' }} />
                  </div>
                  <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                    <button type="button" className="btn" style={{ background: 'rgba(255,255,255,0.05)', color: 'white', border: '1px solid var(--glass-border)', boxShadow: 'none' }} onClick={() => setIsAddStudentModalOpen(false)}>Bekor Qilish</button>
                    <button type="submit" className="btn" style={{ marginTop: '0' }}>Saqlash</button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {isAddCourseModalOpen && (
            <div className="modal-overlay" onClick={() => setIsAddCourseModalOpen(false)}>
              <div className="modal-content fade-in" onClick={e => e.stopPropagation()} style={{ borderRadius: '20px' }}>
                <div className="modal-header">
                  <h3>Yangi Kurs Qo'shish</h3>
                  <button className="close-btn" onClick={() => setIsAddCourseModalOpen(false)}>&times;</button>
                </div>
                <form onSubmit={(e) => {
                  e.preventDefault();
                  setCourses([...courses, { id: Date.now(), name: newCourse.name, duration: newCourse.duration, price: newCourse.price, studentsCount: 0, level: newCourse.level }]);
                  setIsAddCourseModalOpen(false);
                  setNewCourse({ name: '', duration: '', price: '', level: '' });
                }}>
                  <div className="form-grid-2">
                    <div className="form-group">
                      <label>Kurs Nomi</label>
                      <input type="text" className="form-input" required placeholder="Masalan: Frontend React" value={newCourse.name} onChange={e => setNewCourse({...newCourse, name: e.target.value})} />
                    </div>
                    <div className="form-group">
                      <label>Davomiyligi</label>
                      <input type="text" className="form-input" required placeholder="Masalan: 6 oy" value={newCourse.duration} onChange={e => setNewCourse({...newCourse, duration: e.target.value})} />
                    </div>
                    <div className="form-group">
                      <label>Narxi</label>
                      <input type="text" className="form-input" required placeholder="Masalan: $200" value={newCourse.price} onChange={e => setNewCourse({...newCourse, price: e.target.value})} />
                    </div>
                    <div className="form-group">
                      <label>Daraja</label>
                      <input type="text" className="form-input" required placeholder="Masalan: Beginner" value={newCourse.level} onChange={e => setNewCourse({...newCourse, level: e.target.value})} />
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                    <button type="button" className="btn" style={{ background: 'rgba(255,255,255,0.05)', color: 'white', border: '1px solid var(--glass-border)', boxShadow: 'none' }} onClick={() => setIsAddCourseModalOpen(false)}>Bekor Qilish</button>
                    <button type="submit" className="btn" style={{ marginTop: '0' }}>Saqlash</button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {isAddGroupModalOpen && (
            <div className="modal-overlay" onClick={() => setIsAddGroupModalOpen(false)}>
              <div className="modal-content fade-in" onClick={e => e.stopPropagation()} style={{ borderRadius: '20px' }}>
                <div className="modal-header">
                  <h3>Yangi Guruh Qo'shish</h3>
                  <button className="close-btn" onClick={() => setIsAddGroupModalOpen(false)}>&times;</button>
                </div>
                <form onSubmit={(e) => {
                  e.preventDefault();
                  const parsedDays = newGroup.days.split(',').map(d => d.trim()).filter(d => d);
                  setGroups([...groups, { id: Date.now(), ...newGroup, days: parsedDays.length ? parsedDays : ['Du', 'Ch', 'Ju'] }]);
                  setIsAddGroupModalOpen(false);
                  setNewGroup({ name: '', startTime: '', endTime: '', days: '', teacher: '' });
                }}>
                  <div className="form-grid-2">
                    <div className="form-group">
                      <label>Guruh Nomi</label>
                      <input type="text" className="form-input" required placeholder="Masalan: Frontend React B1" value={newGroup.name} onChange={e => setNewGroup({...newGroup, name: e.target.value})} />
                    </div>
                    <div className="form-group">
                      <label>Ustoz</label>
                      <input type="text" className="form-input" required placeholder="Masalan: Anvar Toshpulatov" value={newGroup.teacher} onChange={e => setNewGroup({...newGroup, teacher: e.target.value})} />
                    </div>
                    <div className="form-group">
                      <label>Boshlanish vaqti</label>
                      <input type="text" className="form-input" required placeholder="14:00" value={newGroup.startTime} onChange={e => setNewGroup({...newGroup, startTime: e.target.value})} />
                    </div>
                    <div className="form-group">
                      <label>Tugash vaqti</label>
                      <input type="text" className="form-input" required placeholder="16:00" value={newGroup.endTime} onChange={e => setNewGroup({...newGroup, endTime: e.target.value})} />
                    </div>
                    <div className="form-group" style={{ gridColumn: 'span 2' }}>
                      <label>Kunlar (Vergul bilan ajrating)</label>
                      <input type="text" className="form-input" required placeholder="Du, Ch, Ju" value={newGroup.days} onChange={e => setNewGroup({...newGroup, days: e.target.value})} />
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                    <button type="button" className="btn" style={{ background: 'rgba(255,255,255,0.05)', color: 'white', border: '1px solid var(--glass-border)', boxShadow: 'none' }} onClick={() => setIsAddGroupModalOpen(false)}>Bekor Qilish</button>
                    <button type="submit" className="btn" style={{ marginTop: '0' }}>Saqlash</button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {isEditGroupModalOpen && editingGroup && (
            <div className="modal-overlay" onClick={() => setIsEditGroupModalOpen(false)}>
              <div className="modal-content fade-in" onClick={e => e.stopPropagation()} style={{ borderRadius: '20px' }}>
                <div className="modal-header">
                  <h3>Guruhni Tahrirlash</h3>
                  <button className="close-btn" onClick={() => setIsEditGroupModalOpen(false)}>&times;</button>
                </div>
                <form onSubmit={(e) => {
                  e.preventDefault();
                  const parsedDays = typeof editingGroup.days === 'string' ? editingGroup.days.split(',').map(d => d.trim()).filter(d => d) : editingGroup.days;
                  setGroups(groups.map(g => g.id === editingGroup.id ? { ...editingGroup, days: parsedDays.length ? parsedDays : g.days } : g));
                  setIsEditGroupModalOpen(false);
                  setEditingGroup(null);
                }}>
                  <div className="form-grid-2">
                    <div className="form-group">
                      <label>Guruh Nomi</label>
                      <input type="text" className="form-input" required value={editingGroup.name} onChange={e => setEditingGroup({...editingGroup, name: e.target.value})} />
                    </div>
                    <div className="form-group">
                      <label>Ustoz</label>
                      <input type="text" className="form-input" required value={editingGroup.teacher} onChange={e => setEditingGroup({...editingGroup, teacher: e.target.value})} />
                    </div>
                    <div className="form-group">
                      <label>Boshlanish vaqti</label>
                      <input type="text" className="form-input" required value={editingGroup.startTime} onChange={e => setEditingGroup({...editingGroup, startTime: e.target.value})} />
                    </div>
                    <div className="form-group">
                      <label>Tugash vaqti</label>
                      <input type="text" className="form-input" required value={editingGroup.endTime} onChange={e => setEditingGroup({...editingGroup, endTime: e.target.value})} />
                    </div>
                    <div className="form-group" style={{ gridColumn: 'span 2' }}>
                      <label>Kunlar (Vergul bilan ajrating)</label>
                      <input type="text" className="form-input" required value={typeof editingGroup.days === 'string' ? editingGroup.days : editingGroup.days.join(', ')} onChange={e => setEditingGroup({...editingGroup, days: e.target.value})} />
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem', justifyContent: 'space-between' }}>
                    <button type="button" className="btn" style={{ background: 'rgba(239, 68, 68, 0.1)', color: 'var(--danger)', border: '1px solid rgba(239, 68, 68, 0.3)', boxShadow: 'none', margin: 0, width: 'auto' }} onClick={() => {
                        if (window.confirm("Rostdan ham guruhni o'chirmoqchimisiz?")) {
                          setGroups(groups.filter(g => g.id !== editingGroup.id));
                          setIsEditGroupModalOpen(false);
                        }
                    }}>O'chirish</button>
                    <div style={{ display: 'flex', gap: '1rem' }}>
                      <button type="button" className="btn" style={{ background: 'rgba(255,255,255,0.05)', color: 'white', border: '1px solid var(--glass-border)', boxShadow: 'none', margin: 0, width: 'auto' }} onClick={() => setIsEditGroupModalOpen(false)}>Bekor Qilish</button>
                      <button type="submit" className="btn" style={{ margin: 0, width: 'auto' }}>Saqlash</button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          )}
        </main>
      </div>
    );
  };

  return (
    <>
      {!user && (
        <div style={{ position: 'fixed', top: '2rem', right: '2rem', zIndex: 9999, display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <select 
            value={lang} 
            onChange={(e) => {
              setLang(e.target.value);
              localStorage.setItem('lang', e.target.value);
            }}
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--glass-border)',
              color: 'var(--text-main)',
              padding: '0.5rem 1rem',
              borderRadius: '12px',
              cursor: 'pointer',
              fontSize: '0.9rem',
              outline: 'none',
              backdropFilter: 'blur(8px)',
              boxShadow: '0 4px 30px rgba(0, 0, 0, 0.1)',
            }}
          >
            <option value="uz">O'zbekcha</option>
            <option value="ru">Русский</option>
            <option value="en">English</option>
          </select>
          <button 
            onClick={toggleTheme} 
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--glass-border)',
              color: 'var(--text-main)',
              width: '48px',
              height: '48px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              backdropFilter: 'blur(8px)',
              boxShadow: '0 4px 30px rgba(0, 0, 0, 0.1)',
              margin: 0,
            }}
            className="theme-toggle-btn"
            title="Mavzuni o'zgartirish"
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
      )}
      <Routes>
        <Route path="/" element={user ? <Navigate to="/dashboard" /> : <RoleSelect setRole={setRole} t={t} />} />
        <Route path="/auth" element={user ? <Navigate to="/dashboard" /> : <Auth role={role} setToken={setToken} setUser={setUser} t={t} lang={lang} />} />
        <Route path="/dashboard/*" element={renderDashboard()} />
      </Routes>
    </>
  );
}

export default App;
