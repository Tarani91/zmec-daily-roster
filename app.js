(() => {
  'use strict';

  const STORAGE_KEY_DAYS = 'zmec_schedule_days_v3';
  const STORAGE_KEY_TIMINGS = 'zmec_custom_timings_v3';
  const STORAGE_KEY_ROSTER = 'zmec_custom_roster_v1';
  const STORAGE_KEY_ACCOUNTS = 'zmec_manager_accounts_v1';
  const SESSION_USER_KEY = 'zmec_current_user_v1';
  const SUPABASE_URL = 'https://ecezuzjyrscnphsqbgoe.supabase.co';
  const SUPABASE_KEY = 'sb_publishable_wp0pscFh6wfb_UZJ83JYCw_5OQD0TEs';
  const TIMINGS_ROW_KEY = '__custom_timings__';
  const ROSTER_ROW_KEY = '__custom_roster__';
  const ACCOUNTS_ROW_KEY = '__manager_accounts__';

  const DEFAULT_ACCOUNTS = [
    { id: 'vidhya', name: 'Vidhya', label: 'ZMEC 01 Centre Head', scopeCentre: 'zmec_01', scopeCategory: 'all', isAdmin: false, pin: '1234' },
    { id: 'sonali', name: 'Sonali', label: 'ZMEC 02 Centre Head', scopeCentre: 'zmec_02', scopeCategory: 'all', isAdmin: false, pin: '1234' },
    { id: 'shanthala', name: 'Shanthala', label: 'ZMEC 03 Centre Head', scopeCentre: 'zmec_03', scopeCategory: 'all', isAdmin: false, pin: '1234' },
    { id: 'reena', name: 'Reena', label: 'ZMEC 04 Centre Head', scopeCentre: 'zmec_04', scopeCategory: 'all', isAdmin: false, pin: '1234' },
    { id: 'sudha', name: 'Sudha', label: 'ZMEC 05 Centre Head', scopeCentre: 'zmec_05', scopeCategory: 'all', isAdmin: false, pin: '1234' },
    { id: 'deepa', name: 'Deepa', label: 'Optoms Lead', scopeCentre: 'all', scopeCategory: 'optom', isAdmin: false, pin: '1234' },
    { id: 'leena', name: 'Leena', label: 'All Access', scopeCentre: 'all', scopeCategory: 'all', isAdmin: true, pin: '1234' },
    { id: 'sharmila', name: 'Sharmila (HR)', label: 'HR · All Access', scopeCentre: 'all', scopeCategory: 'all', isAdmin: true, pin: '1234' },
  ];

  const supabaseClient =
    window.supabase && typeof window.supabase.createClient === 'function'
      ? window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY)
      : null;

  const DEFAULT_STAFF_ROSTER = [
    // Doctors
    { id: 'dr_tripti', name: 'Dr. Tripti', role: 'Doctor', category: 'doctor' },
    { id: 'dr_priya', name: 'Dr. Priya', role: 'Doctor', category: 'doctor' },
    { id: 'dr_suma', name: 'Dr. Suma', role: 'Doctor', category: 'doctor' },
    { id: 'dr_soumya', name: 'Dr. Soumya', role: 'Doctor', category: 'doctor' },
    { id: 'dr_saranya', name: 'Dr. Saranya', role: 'Doctor', category: 'doctor' },
    { id: 'dr_kulsum', name: 'Dr. Kulsum', role: 'Doctor', category: 'doctor' },
    { id: 'dr_rose', name: 'Dr. Rose', role: 'Doctor', category: 'doctor' },
    { id: 'dr_sushma', name: 'Dr. Sushma', role: 'Doctor', category: 'doctor' },
    { id: 'dr_zamindar', name: 'Dr. Zamindar', role: 'Doctor', category: 'doctor' },
    { id: 'dr_karthiyayini', name: 'Dr. Karthiyayini', role: 'Doctor', category: 'doctor' },
    { id: 'dr_nazia', name: 'Dr. Nazia', role: 'Doctor', category: 'doctor' },
    { id: 'dr_pratibha', name: 'Dr. Pratibha', role: 'Doctor', category: 'doctor' },

    // Senior Optoms
    { id: 'sudha', name: 'Sudha', role: 'Centre Head & Senior Optom', category: 'optom' },
    { id: 'deepa', name: 'Deepa C', role: 'Senior Optom', category: 'optom' },
    { id: 'shilpa', name: 'Shilpa', role: 'Senior Optom', category: 'optom' },
    { id: 'pingla', name: 'Pingla Priya', role: 'Senior Optom', category: 'optom' },
    { id: 'blessy', name: 'Blessy', role: 'Senior Optom', category: 'optom' },

    // Jr Optoms
    { id: 'deepika', name: 'Deepika', role: 'Jr Optom', category: 'optom' },
    { id: 'kavya', name: 'Kavya', role: 'Jr Optom', category: 'optom' },
    { id: 'sangeetha', name: 'Sangeetha', role: 'Jr Optom', category: 'optom' },
    { id: 'sayana', name: 'Sayana', role: 'Jr Optom', category: 'optom' },

    // MLOPs (including MLOP & Centre Heads)
    { id: 'vidhya', name: 'Vidhya', role: 'MLOP & Centre Head', category: 'mlop' },
    { id: 'sonali', name: 'Sonali', role: 'MLOP & Centre Head', category: 'mlop' },
    { id: 'kanaga', name: 'Kanaga', role: 'MLOP', category: 'mlop' },
    { id: 'priya_murugan', name: 'Priya Murugan', role: 'MLOP', category: 'mlop' },
    { id: 'akshatha', name: 'Akshatha', role: 'MLOP', category: 'mlop' },
    { id: 'deepa_e', name: 'Deepa E', role: 'MLOP', category: 'mlop' },
    { id: 'tarani', name: 'Tarani', role: 'MLOP', category: 'mlop' },
    { id: 'deepa_mani', name: 'Deepa Mani', role: 'MLOP', category: 'mlop' },

    // Admin, Centre Heads, Counsellors, OPD, Accounts, Pharmacy & OT
    { id: 'shanthala', name: 'Shanthala', role: 'Centre Head', category: 'admin_ot' },
    { id: 'sophia_reena', name: 'Sophia Reena', role: 'Centre Head', category: 'admin_ot' },
    { id: 'manjula', name: 'Manjula', role: 'Counsellor', category: 'admin_ot' },
    { id: 'ramya_counsellor', name: 'Ramya (Counsellor)', role: 'Counsellor', category: 'admin_ot' },
    { id: 'ramya', name: 'Ramya', role: 'OPD Coordinator', category: 'admin_ot' },
    { id: 'saritha', name: 'Saritha', role: 'OPD Coordinator', category: 'admin_ot' },
    { id: 'vineetha', name: 'Vineetha', role: 'OPD Coordinator', category: 'admin_ot' },
    { id: 'nancy_esther', name: 'Nancy Esther', role: 'OPD Coordinator', category: 'admin_ot' },
    { id: 'martina', name: 'Martina', role: 'OPD Coordinator', category: 'admin_ot' },
    { id: 'lakshmi', name: 'Lakshmi', role: 'Accounts Head', category: 'admin_ot' },
    { id: 'nandini', name: 'Nandini', role: 'Account', category: 'admin_ot' },
    { id: 'kaviya_acc', name: 'Kaviya', role: 'Account', category: 'admin_ot' },
    { id: 'chandrashekhar', name: 'Chandrashekhar', role: 'Account', category: 'admin_ot' },
    { id: 'varalakshmi', name: 'Varalakshmi', role: 'Cashier', category: 'admin_ot' },
    { id: 'geetha', name: 'Geetha', role: 'Cashier', category: 'admin_ot' },
    { id: 'ayesha', name: 'Ayesha', role: 'Cashier', category: 'admin_ot' },
    { id: 'harjit', name: 'Harjit', role: 'Pharmacist', category: 'admin_ot' },
    { id: 'roopa', name: 'Roopa', role: 'OT Head', category: 'admin_ot' },
    { id: 'nancy_flora', name: 'Nancy Flora', role: 'OT', category: 'admin_ot' },
    { id: 'shantha', name: 'Shantha', role: 'OT', category: 'admin_ot' },
    { id: 'hitha', name: 'Hitha', role: 'OT', category: 'admin_ot' },
    { id: 'chaithra', name: 'Chaithra', role: 'OT', category: 'admin_ot' },
    { id: 'salomi', name: 'Salomi', role: 'OT', category: 'admin_ot' },

    // Support Staff, Security & Driver
    { id: 'nirmala', name: 'Nirmala', role: 'Support Staff', category: 'support' },
    { id: 'mary', name: 'Mary', role: 'Support Staff', category: 'support' },
    { id: 'sangeetha_sup', name: 'Sangeetha (Support)', role: 'Support Staff', category: 'support' },
    { id: 'mohan', name: 'Mohan', role: 'Security', category: 'support' },
    { id: 'sumithra', name: 'Sumithra', role: 'Support Staff', category: 'support' },
    { id: 'dhanamma', name: 'Dhanamma', role: 'Support Staff', category: 'support' },
    { id: 'gowri', name: 'Gowri', role: 'Support Staff', category: 'support' },
    { id: 'venkat', name: 'Venkat', role: 'Security', category: 'support' },
    { id: 'valli', name: 'Valli', role: 'Support Staff', category: 'support' },
    { id: 'aishwarya', name: 'Aishwarya', role: 'Support Staff', category: 'support' },
    { id: 'vijay', name: 'Vijay', role: 'Security', category: 'support' },
    { id: 'anbu', name: 'Anbu', role: 'Driver', category: 'support' },
  ];

  const DEFAULT_CENTRES = [
    {
      id: 'zmec_01',
      name: 'ZMEC 01',
      minRequired: 4,
      slots: [
        { slotId: 'zmec01_tripti', staffId: 'dr_tripti', timing: '10:00 AM - 6:00 PM' },
        { slotId: 'zmec01_vidhya', staffId: 'vidhya', timing: '9:30 AM - 5:30 PM' },
        { slotId: 'zmec01_ramya', staffId: 'ramya', timing: '9:00 AM - 5:00 PM' },
        { slotId: 'zmec01_deepika', staffId: 'deepika', timing: '10:00 AM - 7:00 PM' },
      ],
    },
    {
      id: 'zmec_02',
      name: 'ZMEC 02',
      minRequired: 12,
      slots: [
        { slotId: 'zmec02_sonali', staffId: 'sonali', timing: '8:30 AM - 5:30 PM' },
        { slotId: 'zmec02_kanaga', staffId: 'kanaga', timing: '10:00 AM - 6:00 PM' },
        { slotId: 'zmec02_lakshmi', staffId: 'lakshmi', timing: '9:00 AM - 5:00 PM' },
        { slotId: 'zmec02_nandini', staffId: 'nandini', timing: '9:00 AM - 5:00 PM' },
        { slotId: 'zmec02_kaviya', staffId: 'kaviya_acc', timing: '10:00 AM - 7:00 PM' },
        { slotId: 'zmec02_chandra', staffId: 'chandrashekhar', timing: 'Timing TBD' },
        { slotId: 'zmec02_roopa', staffId: 'roopa', timing: '8:30 AM - 4:30 PM' },
        { slotId: 'zmec02_nancy', staffId: 'nancy_flora', timing: '9:00 AM - 5:00 PM' },
        { slotId: 'zmec02_shantha', staffId: 'shantha', timing: '9:00 AM - 5:00 PM' },
        { slotId: 'zmec02_hitha', staffId: 'hitha', timing: '8:30 AM - 5:30 PM' },
        { slotId: 'zmec02_chaithra', staffId: 'chaithra', timing: '10:00 AM - 7:00 PM' },
        { slotId: 'zmec02_salomi', staffId: 'salomi', timing: '9:30 AM - 6:30 PM' },
        { slotId: 'zmec02_nirmala', staffId: 'nirmala', timing: '9:00 AM - 7:00 PM' },
        { slotId: 'zmec02_mary', staffId: 'mary', timing: '8:30 AM - 5:30 PM' },
        { slotId: 'zmec02_sangeetha', staffId: 'sangeetha_sup', timing: '9:00 AM - 6:00 PM' },
        { slotId: 'zmec02_mohan', staffId: 'mohan', timing: '8:30 AM - 7:00 PM' },
      ],
    },
    {
      id: 'zmec_03',
      name: 'ZMEC 03',
      minRequired: 12,
      slots: [
        { slotId: 'zmec03_priya', staffId: 'dr_priya', timing: '11:00 AM - 7:00 PM' },
        { slotId: 'zmec03_suma', staffId: 'dr_suma', timing: '8:00 AM - 4:00 PM (M/W/F)' },
        { slotId: 'zmec03_soumya', staffId: 'dr_soumya', timing: '10:00 AM - 4:00 PM' },
        { slotId: 'zmec03_saranya', staffId: 'dr_saranya', timing: '9:00 AM - 2:00 PM' },
        { slotId: 'zmec03_kulsum', staffId: 'dr_kulsum', timing: '2:00 PM - 6:00 PM' },
        { slotId: 'zmec03_shanthala', staffId: 'shanthala', timing: '8:30 AM - 5:30 PM' },
        { slotId: 'zmec03_vara', staffId: 'varalakshmi', timing: '10:00 AM - 7:00 PM' },
        { slotId: 'zmec03_harjit', staffId: 'harjit', timing: '10:00 AM - 6:00 PM' },
        { slotId: 'zmec03_saritha', staffId: 'saritha', timing: '8:30 AM - 4:30 PM' },
        { slotId: 'zmec03_priyam', staffId: 'priya_murugan', timing: '9:00 AM - 7:00 PM' },
        { slotId: 'zmec03_pingla', staffId: 'pingla', timing: '10:00 AM - 7:00 PM' },
        { slotId: 'zmec03_shilpa', staffId: 'shilpa', timing: '10:00 AM - 7:00 PM' },
        { slotId: 'zmec03_sayana', staffId: 'sayana', timing: '8:00 AM - 5:00 PM (8-9 AM ZMEC 3)' },
        { slotId: 'zmec03_sumithra', staffId: 'sumithra', timing: '8:30 AM - 2:00 PM' },
        { slotId: 'zmec03_dhanamma', staffId: 'dhanamma', timing: '11:00 AM - 7:00 PM' },
      ],
    },
    {
      id: 'zmec_04',
      name: 'ZMEC 04',
      minRequired: 8,
      slots: [
        { slotId: 'zmec04_rose', staffId: 'dr_rose', timing: '11:00 AM - 7:00 PM' },
        { slotId: 'zmec04_sushma', staffId: 'dr_sushma', timing: '9:00 AM - 5:00 PM' },
        { slotId: 'zmec04_sophia', staffId: 'sophia_reena', timing: '11:00 AM - 7:00 PM' },
        { slotId: 'zmec04_akshatha', staffId: 'akshatha', timing: '10:00 AM - 7:00 PM' },
        { slotId: 'zmec04_geetha', staffId: 'geetha', timing: '10:00 AM - 7:00 PM' },
        { slotId: 'zmec04_deepa', staffId: 'deepa', timing: '10:30 AM - 7:00 PM' },
        { slotId: 'zmec04_sangeetha', staffId: 'sangeetha', timing: '10:00 AM - 7:00 PM' },
        { slotId: 'zmec04_gowri', staffId: 'gowri', timing: '9:00 AM - 6:00 PM' },
        { slotId: 'zmec04_venkat', staffId: 'venkat', timing: '8:30 AM - 7:00 PM' },
      ],
    },
    {
      id: 'zmec_05',
      name: 'ZMEC 05',
      minRequired: 15,
      slots: [
        { slotId: 'zmec05_zamindar', staffId: 'dr_zamindar', timing: '9:00 AM - 5:00 PM' },
        { slotId: 'zmec05_karthi', staffId: 'dr_karthiyayini', timing: '9:00 AM - 5:00 PM / 11:00 AM - 7:00 PM' },
        { slotId: 'zmec05_nazia', staffId: 'dr_nazia', timing: '9:00 AM - 5:00 PM (Thurs 11-7)' },
        { slotId: 'zmec05_pratibha', staffId: 'dr_pratibha', timing: '10:00 AM - 6:00 PM' },
        { slotId: 'zmec05_sudha', staffId: 'sudha', timing: '9:00 AM - 5:00 PM' },
        { slotId: 'zmec05_manjula', staffId: 'manjula', timing: '9:30 AM - 5:30 PM' },
        { slotId: 'zmec05_ramya', staffId: 'ramya_counsellor', timing: '10:30 AM - 6:30 PM' },
        { slotId: 'zmec05_vineetha', staffId: 'vineetha', timing: '11:00 AM - 7:00 PM' },
        { slotId: 'zmec05_ayesha', staffId: 'ayesha', timing: '8:30 AM - 5:30 PM' },
        { slotId: 'zmec05_nancy', staffId: 'nancy_esther', timing: '9:00 AM - 6:00 PM' },
        { slotId: 'zmec05_martina', staffId: 'martina', timing: 'Timing TBD' },
        { slotId: 'zmec05_blessy', staffId: 'blessy', timing: '11:00 AM - 7:00 PM' },
        { slotId: 'zmec05_kavya', staffId: 'kavya', timing: '10:00 AM - 6:00 PM' },
        { slotId: 'zmec05_sayana', staffId: 'sayana', timing: '9:00 AM - 5:00 PM (After ZMEC 3)' },
        { slotId: 'zmec05_deepae', staffId: 'deepa_e', timing: '10:00 AM - 7:00 PM' },
        { slotId: 'zmec05_valli', staffId: 'valli', timing: '8:30 AM - 5:30 PM' },
        { slotId: 'zmec05_aishwarya', staffId: 'aishwarya', timing: '9:30 AM - 6:30 PM' },
        { slotId: 'zmec05_vijay', staffId: 'vijay', timing: '8:30 AM - 7:00 PM' },
        { slotId: 'zmec05_anbu', staffId: 'anbu', timing: 'Timing TBD' },
      ],
    },
  ];

  // State
  let currentDate = getTodayISO();
  let activeFilter = 'all'; // 'all' | 'doctor' | 'optom' | 'mlop' | 'admin_ot' | 'support'
  let activeCentreFilter = 'all'; // 'all' | 'zmec_01' .. 'zmec_05'
  let staffSearchQuery = '';
  let customTimings = loadCustomTimings();
  let allDaysState = loadDaysState();
  let managerAccounts = loadManagerAccounts();
  let currentUser = loadSessionUser();
  let isEditUnlocked = Boolean(currentUser);
  let { roster: STAFF_ROSTER, centres: BASE_CENTRES } = loadCustomRoster();

  // DOM References
  const userProfileBtn = document.getElementById('userProfileBtn');
  const authGate = document.getElementById('authGate');
  const authForm = document.getElementById('authForm');
  const authUserSelect = document.getElementById('authUserSelect');
  const authPinInput = document.getElementById('authPinInput');
  const authErrorMsg = document.getElementById('authErrorMsg');
  const guestLoginBtn = document.getElementById('guestLoginBtn');
  const manageDropdown = document.getElementById('manageDropdown');
  const downloadPngBtn = document.getElementById('downloadPngBtn');
  const activityLogList = document.getElementById('activityLogList');
  const activityCountBadge = document.getElementById('activityCountBadge');
  const requestsList = document.getElementById('requestsList');
  const requestsCountBadge = document.getElementById('requestsCountBadge');
  const rosterModalTabs = document.getElementById('rosterModalTabs');
  const dateInput = document.getElementById('scheduleDate');
  const prevDayBtn = document.getElementById('prevDayBtn');
  const nextDayBtn = document.getElementById('nextDayBtn');
  const todayBtn = document.getElementById('todayBtn');
  const centreFilterBar = document.getElementById('centreFilterBar');
  const roleFilterBar = document.getElementById('roleFilterBar');
  const centresGrid = document.getElementById('centresGrid');
  const campToggle = document.getElementById('campToggle');
  const noCampBtn = document.getElementById('noCampBtn');
  const activeCampBtn = document.getElementById('activeCampBtn');
  const campBody = document.getElementById('campBody');
  const staffSearchInput = document.getElementById('staffSearchInput');
  const staffPoolContainer = document.getElementById('staffPoolContainer');
  const resetDayBtn = document.getElementById('resetDayBtn');
  const downloadCsvBtn = document.getElementById('downloadCsvBtn');
  const printPdfBtn = document.getElementById('printPdfBtn');
  const copySummaryBtn = document.getElementById('copySummaryBtn');
  const copyLeavesBtn = document.getElementById('copyLeavesBtn');
  const plannedLeaveBtn = document.getElementById('plannedLeaveBtn');
  const editTimingsBtn = document.getElementById('editTimingsBtn');
  const timingsModal = document.getElementById('timingsModal');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const saveTimingsBtn = document.getElementById('saveTimingsBtn');
  const restoreDefaultsBtn = document.getElementById('restoreDefaultsBtn');
  const modalBody = document.getElementById('modalBody');
  const leavesModal = document.getElementById('leavesModal');
  const closeLeavesModalBtn = document.getElementById('closeLeavesModalBtn');
  const leavesRangeTabs = document.getElementById('leavesRangeTabs');
  const leavesCustomDates = document.getElementById('leavesCustomDates');
  const leavesFromDate = document.getElementById('leavesFromDate');
  const leavesToDate = document.getElementById('leavesToDate');
  const leavesCentreFilter = document.getElementById('leavesCentreFilter');
  const leavesRoleFilter = document.getElementById('leavesRoleFilter');
  const leavesReportPreview = document.getElementById('leavesReportPreview');
  const copyLeavesConfirmBtn = document.getElementById('copyLeavesConfirmBtn');
  const downloadLeavesCsvBtn = document.getElementById('downloadLeavesCsvBtn');
  const plannedLeaveModal = document.getElementById('plannedLeaveModal');
  const closePlannedLeaveBtn = document.getElementById('closePlannedLeaveBtn');
  const donePlannedLeaveBtn = document.getElementById('donePlannedLeaveBtn');
  const plannedStaffSelect = document.getElementById('plannedStaffSelect');
  const plannedLeaveMode = document.getElementById('plannedLeaveMode');
  const plannedFromTime = document.getElementById('plannedFromTime');
  const plannedTimeSep = document.getElementById('plannedTimeSep');
  const plannedToTime = document.getElementById('plannedToTime');
  const calPrevMonthBtn = document.getElementById('calPrevMonthBtn');
  const calNextMonthBtn = document.getElementById('calNextMonthBtn');
  const calMonthLabel = document.getElementById('calMonthLabel');
  const plannedCalendarGrid = document.getElementById('plannedCalendarGrid');
  const plannedPersonList = document.getElementById('plannedPersonList');
  const plannedBlockFrom = document.getElementById('plannedBlockFrom');
  const plannedBlockTo = document.getElementById('plannedBlockTo');
  const plannedBlockRangeBtn = document.getElementById('plannedBlockRangeBtn');
  const viewSwitcher = document.getElementById('viewSwitcher');
  const mainCalendarView = document.getElementById('mainCalendarView');
  const mainCalPrevBtn = document.getElementById('mainCalPrevBtn');
  const mainCalNextBtn = document.getElementById('mainCalNextBtn');
  const mainCalMonthLabel = document.getElementById('mainCalMonthLabel');
  const mainCalendarGrid = document.getElementById('mainCalendarGrid');
  const hrDashboardTab = document.getElementById('hrDashboardTab');
  const mainHrView = document.getElementById('mainHrView');
  const hrPrevMonthBtn = document.getElementById('hrPrevMonthBtn');
  const hrNextMonthBtn = document.getElementById('hrNextMonthBtn');
  const hrMonthLabel = document.getElementById('hrMonthLabel');
  const hrSearchInput = document.getElementById('hrSearchInput');
  const hrExportCsvBtn = document.getElementById('hrExportCsvBtn');
  const hrSummaryCards = document.getElementById('hrSummaryCards');
  const hrBreakdownGrid = document.getElementById('hrBreakdownGrid');
  const hrTableSubtitle = document.getElementById('hrTableSubtitle');
  const hrTableBody = document.getElementById('hrTableBody');
  const openMatrixExportBtn = document.getElementById('openMatrixExportBtn');
  const matrixExportModal = document.getElementById('matrixExportModal');
  const closeMatrixModalBtn = document.getElementById('closeMatrixModalBtn');
  const matrixFromDate = document.getElementById('matrixFromDate');
  const matrixToDate = document.getElementById('matrixToDate');
  const matrixRoleSelect = document.getElementById('matrixRoleSelect');
  const matrixCentreChecks = document.getElementById('matrixCentreChecks');
  const matrixPreviewSheet = document.getElementById('matrixPreviewSheet');
  const downloadMatrixCsvBtn = document.getElementById('downloadMatrixCsvBtn');
  const downloadMatrixPngBtn = document.getElementById('downloadMatrixPngBtn');
  const toastEl = document.getElementById('toast');
  const syncStatusEl = document.getElementById('syncStatus');

  function setSyncStatus(state, text) {
    if (!syncStatusEl) return;
    syncStatusEl.className = `sync-pill sync-${state}`;
    syncStatusEl.innerHTML = `&#9679; ${text}`;
  }

  // Helpers
  function getTodayISO() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function shiftDateISO(iso, deltaDays) {
    const [y, m, d] = iso.split('-').map(Number);
    const dt = new Date(y, m - 1, d);
    dt.setDate(dt.getDate() + deltaDays);
    const yy = dt.getFullYear();
    const mm = String(dt.getMonth() + 1).padStart(2, '0');
    const dd = String(dt.getDate()).padStart(2, '0');
    return `${yy}-${mm}-${dd}`;
  }

  function formatDisplayDate(iso) {
    const [y, m, d] = iso.split('-').map(Number);
    const dt = new Date(y, m - 1, d);
    return dt.toLocaleDateString('en-IN', {
      weekday: 'long',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  }

  function getInitials(name) {
    const cleaned = String(name || '').replace(/^Dr\.\s*/i, '').trim();
    const parts = cleaned.split(/\s+/).filter(Boolean);
    if (parts.length === 0) return '?';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }

  function getStaffById(id) {
    return STAFF_ROSTER.find((s) => s.id === id) || null;
  }

  function getRoleBadgeClass(role) {
    if (role === 'Doctor') return 'badge-doctor';
    if (role.includes('Centre Head')) return 'badge-head';
    if (role.includes('Senior Optom')) return 'badge-sr';
    if (role === 'Jr Optom') return 'badge-jr';
    if (role.includes('MLOP')) return 'badge-mlop';
    if (role === 'Support Staff' || role === 'Security' || role === 'Driver') return 'badge-support';
    if (role.startsWith('OT')) return 'badge-ot';
    return 'badge-admin';
  }

  const BRANCH_SECTIONS = [
    'Doctors',
    'Optoms',
    'Centre Head',
    'MLOPs',
    'Counsellor',
    'OPD Coordinator',
    'Cashier',
    'Accounts',
    'Pharmacist',
    'OT',
    'Supporting Staff',
    'Security',
    'Driver',
  ];

  function getBranchSection(role) {
    if (role === 'Doctor') return 'Doctors';
    if (role === 'Senior Optom' || role === 'Jr Optom') return 'Optoms';
    if (role.includes('Centre Head')) return 'Centre Head';
    if (role === 'MLOP') return 'MLOPs';
    if (role === 'Counsellor') return 'Counsellor';
    if (role === 'OPD Coordinator') return 'OPD Coordinator';
    if (role === 'Cashier') return 'Cashier';
    if (role === 'Accounts Head' || role === 'Account') return 'Accounts';
    if (role === 'Pharmacist') return 'Pharmacist';
    if (role === 'OT Head' || role === 'OT') return 'OT';
    if (role === 'Security') return 'Security';
    if (role === 'Driver') return 'Driver';
    return 'Supporting Staff';
  }

  function getSlotTiming(slot) {
    return customTimings[slot.slotId] ?? slot.timing;
  }

  function loadManagerAccounts() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_ACCOUNTS);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // fallback
    }
    return DEFAULT_ACCOUNTS.map((a) => ({ ...a }));
  }

  function saveManagerAccounts() {
    localStorage.setItem(STORAGE_KEY_ACCOUNTS, JSON.stringify(managerAccounts));
    pushToCloud(ACCOUNTS_ROW_KEY, managerAccounts);
  }

  const GUEST_ACCOUNT = {
    id: 'guest',
    name: 'Guest',
    label: 'View Only',
    scopeCentre: 'all',
    scopeCategory: 'all',
    isAdmin: false,
    isGuest: true,
  };

  function loadSessionUser() {
    try {
      const userId = sessionStorage.getItem(SESSION_USER_KEY);
      if (!userId) return null;
      if (userId === 'guest') return { ...GUEST_ACCOUNT };
      return managerAccounts.find((a) => a.id === userId) || null;
    } catch {
      return null;
    }
  }

  function populateAuthSelect() {
    if (!authUserSelect) return;
    authUserSelect.innerHTML = managerAccounts
      .map((a) => `<option value="${a.id}">${a.name} — ${a.label}</option>`)
      .join('');
  }

  function applyAuthAndScopeUI() {
    isEditUnlocked = Boolean(currentUser && !currentUser.isGuest);
    document.body.classList.toggle('auth-locked', !currentUser);
    document.body.classList.toggle('view-only', !currentUser || Boolean(currentUser.isGuest));
    if (authGate) {
      authGate.classList.toggle('hidden', Boolean(currentUser));
    }
    if (!currentUser) {
      populateAuthSelect();
      if (userProfileBtn) userProfileBtn.innerHTML = '&#128100; Sign In';
      return;
    }

    if (userProfileBtn) {
      userProfileBtn.innerHTML = currentUser.isGuest
        ? '&#128065; Guest (View Only) &middot; Sign Out'
        : `&#128100; ${escapeHtml(currentUser.name)} &middot; Sign Out`;
    }

    if (manageDropdown) {
      manageDropdown.style.display = currentUser.isGuest ? 'none' : '';
    }

    centreFilterBar.querySelectorAll('.filter-tab').forEach((tab) => {
      tab.style.display = '';
      tab.classList.toggle('active', tab.dataset.centre === activeCentreFilter);
    });

    roleFilterBar.querySelectorAll('.filter-tab').forEach((tab) => {
      tab.style.display = '';
      tab.classList.toggle('active', tab.dataset.filter === activeFilter);
    });

    const manageStaffTab = rosterModalTabs?.querySelector('[data-tab="staff"]');
    if (manageStaffTab) {
      manageStaffTab.style.display = currentUser.isAdmin ? '' : 'none';
    }
    if (hrDashboardTab) {
      hrDashboardTab.classList.toggle('hidden', !currentUser.isAdmin);
      if (!currentUser.isAdmin && activeView === 'hr') {
        setMainView('centres');
      }
    }
  }

  function canEditCentre(centreId) {
    if (!currentUser || currentUser.isGuest) return false;
    if (currentUser.isAdmin) return true;
    if (currentUser.scopeCentre !== 'all') return centreId === currentUser.scopeCentre;
    return true;
  }

  function canEditSlot(centreId, staff) {
    if (!currentUser || currentUser.isGuest) return false;
    if (currentUser.isAdmin) return true;
    if (currentUser.scopeCentre !== 'all' && centreId !== currentUser.scopeCentre) return false;
    if (currentUser.scopeCategory !== 'all' && staff?.category !== currentUser.scopeCategory) return false;
    return true;
  }

  function canLockStaff(centreId) {
    if (!currentUser || currentUser.isGuest) return false;
    return currentUser.scopeCentre === centreId;
  }

  function applyEditModeUI() {
    applyAuthAndScopeUI();
  }

  function requireEditMode() {
    if (currentUser && !currentUser.isGuest) return true;
    showToast(currentUser?.isGuest ? 'Guest Mode: View Only' : 'Please sign in first');
    return false;
  }

  function loadCustomRoster() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_ROSTER);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.roster) && Array.isArray(parsed.centres)) {
          return parsed;
        }
      }
    } catch {
      // fallback to defaults
    }
    return {
      roster: DEFAULT_STAFF_ROSTER.map((s) => ({ ...s })),
      centres: DEFAULT_CENTRES.map((c) => ({
        ...c,
        slots: c.slots.map((sl) => ({ ...sl })),
      })),
    };
  }

  function saveCustomRoster() {
    const payload = { roster: STAFF_ROSTER, centres: BASE_CENTRES };
    localStorage.setItem(STORAGE_KEY_ROSTER, JSON.stringify(payload));
    pushToCloud(ROSTER_ROW_KEY, payload);
  }

  function getCategoryForRole(role) {
    if (role === 'Doctor') return 'doctor';
    if (role.includes('Optom')) return 'optom';
    if (role.includes('MLOP')) return 'mlop';
    if (role === 'Support Staff' || role === 'Security' || role === 'Driver') return 'support';
    return 'admin_ot';
  }

  function loadCustomTimings() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_TIMINGS);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function saveCustomTimings() {
    localStorage.setItem(STORAGE_KEY_TIMINGS, JSON.stringify(customTimings));
    pushToCloud(TIMINGS_ROW_KEY, customTimings);
  }

  function loadDaysState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_DAYS);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function saveDaysState(dateStr = currentDate) {
    localStorage.setItem(STORAGE_KEY_DAYS, JSON.stringify(allDaysState));
    if (allDaysState[dateStr]) {
      pushToCloud(dateStr, allDaysState[dateStr]);
    }
  }

  async function pushToCloud(dateKey, payload) {
    if (!supabaseClient) return;
    setSyncStatus('saving', 'Saving...');
    try {
      const { error } = await supabaseClient
        .from('zmec_daily_schedules')
        .upsert(
          {
            date_key: dateKey,
            data: payload,
            updated_at: new Date().toISOString(),
          },
          { onConflict: 'date_key' }
        );
      if (error) throw error;
      setSyncStatus('ok', 'Live Sync');
    } catch (err) {
      console.error('Supabase sync error:', err);
      setSyncStatus('offline', 'Offline (Local Only)');
    }
  }

  async function deleteFromCloud(dateKey) {
    if (!supabaseClient) return;
    setSyncStatus('saving', 'Resetting...');
    try {
      const { error } = await supabaseClient
        .from('zmec_daily_schedules')
        .delete()
        .eq('date_key', dateKey);
      if (error) throw error;
      setSyncStatus('ok', 'Live Sync');
    } catch (err) {
      console.error('Supabase delete error:', err);
      setSyncStatus('offline', 'Offline (Local Only)');
    }
  }

  async function initCloudSync() {
    if (!supabaseClient) {
      setSyncStatus('offline', 'Local Only');
      return;
    }

    try {
      const { data, error } = await supabaseClient
        .from('zmec_daily_schedules')
        .select('date_key, data');

      if (error) throw error;

      if (Array.isArray(data)) {
        data.forEach((row) => {
          if (row.date_key === TIMINGS_ROW_KEY) {
            customTimings = row.data || {};
            localStorage.setItem(STORAGE_KEY_TIMINGS, JSON.stringify(customTimings));
          } else if (row.date_key === ROSTER_ROW_KEY) {
            if (Array.isArray(row.data?.roster) && Array.isArray(row.data?.centres)) {
              STAFF_ROSTER = row.data.roster;
              BASE_CENTRES = row.data.centres;
              localStorage.setItem(STORAGE_KEY_ROSTER, JSON.stringify(row.data));
            }
          } else if (row.date_key === ACCOUNTS_ROW_KEY) {
            if (Array.isArray(row.data) && row.data.length > 0) {
              managerAccounts = row.data;
              localStorage.setItem(STORAGE_KEY_ACCOUNTS, JSON.stringify(managerAccounts));
              if (currentUser) {
                currentUser = managerAccounts.find((a) => a.id === currentUser.id) || currentUser;
              } else {
                populateAuthSelect();
              }
            }
          } else {
            allDaysState[row.date_key] = row.data || {};
          }
        });
        localStorage.setItem(STORAGE_KEY_DAYS, JSON.stringify(allDaysState));
        renderAll();
      }

      setSyncStatus('ok', 'Live Sync');

      // Real-time listener so all open users see changes automatically
      supabaseClient
        .channel('zmec-schedule-realtime')
        .on(
          'postgres_changes',
          { event: '*', schema: 'public', table: 'zmec_daily_schedules' },
          (payload) => {
            if (payload.eventType === 'DELETE') {
              const oldKey = payload.old?.date_key;
              if (oldKey && oldKey !== TIMINGS_ROW_KEY && oldKey !== ROSTER_ROW_KEY && oldKey !== ACCOUNTS_ROW_KEY) {
                delete allDaysState[oldKey];
                localStorage.setItem(STORAGE_KEY_DAYS, JSON.stringify(allDaysState));
                renderAll();
              }
              return;
            }
            const row = payload.new;
            if (!row) return;
            if (row.date_key === TIMINGS_ROW_KEY) {
              customTimings = row.data || {};
              localStorage.setItem(STORAGE_KEY_TIMINGS, JSON.stringify(customTimings));
            } else if (row.date_key === ROSTER_ROW_KEY) {
              if (Array.isArray(row.data?.roster) && Array.isArray(row.data?.centres)) {
                STAFF_ROSTER = row.data.roster;
                BASE_CENTRES = row.data.centres;
                localStorage.setItem(STORAGE_KEY_ROSTER, JSON.stringify(row.data));
              }
            } else if (row.date_key === ACCOUNTS_ROW_KEY) {
              if (Array.isArray(row.data) && row.data.length > 0) {
                managerAccounts = row.data;
                localStorage.setItem(STORAGE_KEY_ACCOUNTS, JSON.stringify(managerAccounts));
              }
            } else {
              allDaysState[row.date_key] = row.data || {};
              localStorage.setItem(STORAGE_KEY_DAYS, JSON.stringify(allDaysState));
            }
            renderAll();
          }
        )
        .subscribe();
    } catch (err) {
      console.error('Supabase init error:', err);
      setSyncStatus('offline', 'Offline (Local Only)');
    }
  }

  function getDayState(dateStr = currentDate) {
    if (!allDaysState[dateStr]) {
      allDaysState[dateStr] = {
        leaves: [],
        leaveDurations: {},
        overrides: {},
        customCentres: null,
        lockedStaff: [],
        borrowRequests: [],
        activityLog: [],
        camp: {
          enabled: false,
          name: '',
          members: ['', '', ''],
        },
      };
    }
    if (!allDaysState[dateStr].leaveDurations) {
      allDaysState[dateStr].leaveDurations = {};
    }
    if (!Array.isArray(allDaysState[dateStr].lockedStaff)) {
      allDaysState[dateStr].lockedStaff = [];
    }
    if (!Array.isArray(allDaysState[dateStr].borrowRequests)) {
      allDaysState[dateStr].borrowRequests = [];
    }
    if (!Array.isArray(allDaysState[dateStr].activityLog)) {
      allDaysState[dateStr].activityLog = [];
    }
    return allDaysState[dateStr];
  }

  function logActivity(dateStr, message) {
    const state = getDayState(dateStr);
    const time = new Date().toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
    });
    const actor = currentUser ? `[${currentUser.name}] ` : '';
    state.activityLog.unshift({ time, text: `${actor}${message}` });
    if (state.activityLog.length > 30) {
      state.activityLog.length = 30;
    }
  }

  const LEAVE_TIME_OPTIONS = [
    '8:00 AM', '8:30 AM', '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM',
    '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM',
    '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM',
    '5:00 PM', '5:30 PM', '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM', '8:00 PM',
  ];

  function getLeaveDurationInfo(dayState, staffId) {
    const info = dayState.leaveDurations?.[staffId];
    if (!info || info.mode !== 'Custom') {
      return { mode: 'Full Day', from: '10:00 AM', to: '11:00 AM', label: 'Full Day' };
    }
    const from = info.from || '10:00 AM';
    const to = info.to || '11:00 AM';
    return { mode: 'Custom', from, to, label: `${from} - ${to}` };
  }

  function buildTimeSelectOptions(selectedVal) {
    return LEAVE_TIME_OPTIONS.map(
      (t) => `<option value="${t}" ${t === selectedVal ? 'selected' : ''}>${t}</option>`
    ).join('');
  }

  function getCentresForDay(dayState, dateStr = currentDate) {
    if (Array.isArray(dayState.customCentres) && dayState.customCentres.length > 0) {
      return dayState.customCentres.map((c) => ({
        ...c,
        slots: c.slots.map((s) => ({ ...s })),
      }));
    }
    const [y, m, d] = dateStr.split('-').map(Number);
    const dayOfWeek = new Date(y, m - 1, d).getDay(); // 0=Sun, 1=Mon, ..., 4=Thu, 5=Fri
    const isMWF = dayOfWeek === 1 || dayOfWeek === 3 || dayOfWeek === 5;
    const isThursday = dayOfWeek === 4;

    return BASE_CENTRES.map((centre) => ({
      ...centre,
      slots: centre.slots
        .filter((slot) => {
          // Smart rule: Dr. Suma only on Mon / Wed / Fri
          if (slot.staffId === 'dr_suma' && !isMWF) return false;
          return true;
        })
        .map((slot) => {
          // Smart rule: Dr. Nazia shifts to 11:00 AM - 7:00 PM on Thursdays
          if (slot.staffId === 'dr_nazia') {
            return {
              ...slot,
              timing: isThursday ? '11:00 AM - 7:00 PM (Thu Shift)' : '9:00 AM - 5:00 PM',
            };
          }
          return { ...slot };
        }),
    }));
  }

  function ensureCustomCentres(dayState) {
    if (!Array.isArray(dayState.customCentres) || dayState.customCentres.length === 0) {
      dayState.customCentres = getCentresForDay(dayState);
    }
    return dayState.customCentres;
  }

  function toggleStaffLock(staffId, centreId) {
    if (!requireEditMode()) return;
    if (!canLockStaff(centreId)) {
      showToast('Only the respective Centre Head can lock or unlock staff in their centre');
      return;
    }
    const dayState = getDayState();
    const staff = getStaffById(staffId);
    const idx = dayState.lockedStaff.indexOf(staffId);
    if (idx === -1) {
      dayState.lockedStaff.push(staffId);
      logActivity(currentDate, `Locked ${staff?.name || staffId}`);
      showToast(`Locked ${staff?.name || staffId}`);
    } else {
      dayState.lockedStaff.splice(idx, 1);
      logActivity(currentDate, `Unlocked ${staff?.name || staffId}`);
      showToast(`Unlocked ${staff?.name || staffId}`);
    }
    saveDaysState();
    renderAll();
  }

  function canApproveRequest(req) {
    if (!currentUser || currentUser.isGuest) return false;
    if (currentUser.isAdmin) return true;
    if (req.fromCentreId && currentUser.scopeCentre === req.fromCentreId) return true;
    const st = getStaffById(req.staffId);
    if (currentUser.scopeCategory === 'optom' && st?.category === 'optom') return true;
    return false;
  }

  function createBorrowRequest(staffId, fromCentreId, fromCentreName, toCentreId, toCentreName) {
    const dayState = getDayState();
    const staff = getStaffById(staffId);
    const duplicate = dayState.borrowRequests.find(
      (r) => r.staffId === staffId && r.toCentreId === toCentreId && r.status === 'pending'
    );
    if (duplicate) {
      showToast(`Borrow request for ${staff?.name} is already pending approval`);
      return;
    }
    dayState.borrowRequests.unshift({
      id: `req_${Date.now().toString(36)}`,
      staffId,
      fromCentreId,
      fromCentreName,
      toCentreId,
      toCentreName,
      requestedBy: currentUser?.name || 'Manager',
      status: 'pending',
      createdAt: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
    });
    logActivity(currentDate, `Requested ${staff?.name} (${fromCentreName} → ${toCentreName})`);
    saveDaysState();
    renderAll();
    showToast(`Locked staff: Approval request sent to ${fromCentreName} / Leena / HR`);
  }

  function handleBorrowDecision(reqId, decision) {
    const dayState = getDayState();
    const req = dayState.borrowRequests.find((r) => r.id === reqId);
    if (!req || req.status !== 'pending') return;
    if (!canApproveRequest(req)) {
      showToast('Only the home Centre Head, Leena, or HR can approve');
      return;
    }
    req.status = decision;
    const staff = getStaffById(req.staffId);
    if (decision === 'approved') {
      const centres = ensureCustomCentres(dayState);
      const src = centres.find((c) => c.id === req.fromCentreId);
      const tgt = centres.find((c) => c.id === req.toCentreId);
      if (src && tgt) {
        const sIdx = src.slots.findIndex((sl) => sl.staffId === req.staffId);
        if (sIdx !== -1) {
          const [moved] = src.slots.splice(sIdx, 1);
          tgt.slots.push(moved);
        }
      }
      logActivity(currentDate, `Approved move: ${staff?.name} (${req.fromCentreName} → ${req.toCentreName})`);
      showToast(`Approved: Moved ${staff?.name} to ${req.toCentreName}`);
    } else {
      logActivity(currentDate, `Rejected move: ${staff?.name} to ${req.toCentreName}`);
      showToast(`Rejected borrow request for ${staff?.name}`);
    }
    saveDaysState();
    renderAll();
  }

  function moveSlotBetweenCentres(sourceCentreId, sourceSlotId, targetCentreId, targetSlotId = null) {
    if (!requireEditMode()) return;
    const dayState = getDayState();
    const centres = ensureCustomCentres(dayState);
    const srcCentre = centres.find((c) => c.id === sourceCentreId);
    const tgtCentre = centres.find((c) => c.id === targetCentreId);
    if (!srcCentre || !tgtCentre) return;

    const srcIdx = srcCentre.slots.findIndex((s) => s.slotId === sourceSlotId);
    if (srcIdx === -1) return;

    const movingStaff = getStaffById(srcCentre.slots[srcIdx].staffId);
    if (!canEditSlot(targetCentreId, movingStaff)) {
      showToast('View Only: You can only move staff into your authorized centre/role');
      return;
    }

    const isLocked = dayState.lockedStaff.includes(movingStaff?.id);
    if (sourceCentreId !== targetCentreId && isLocked && !currentUser.isAdmin && !canEditSlot(sourceCentreId, movingStaff)) {
      createBorrowRequest(movingStaff.id, srcCentre.id, srcCentre.name, tgtCentre.id, tgtCentre.name);
      return;
    }

    const [movedSlot] = srcCentre.slots.splice(srcIdx, 1);

    if (targetSlotId) {
      const tgtIdx = tgtCentre.slots.findIndex((s) => s.slotId === targetSlotId);
      if (tgtIdx !== -1) {
        tgtCentre.slots.splice(tgtIdx, 0, movedSlot);
      } else {
        tgtCentre.slots.push(movedSlot);
      }
    } else {
      tgtCentre.slots.push(movedSlot);
    }

    const staff = getStaffById(movedSlot.staffId);
    if (sourceCentreId !== targetCentreId) {
      logActivity(currentDate, `Moved ${staff?.name || 'staff'} to ${tgtCentre.name}`);
      saveDaysState();
      renderAll();
      showToast(`Moved ${staff?.name || 'staff'} to ${tgtCentre.name}`);
    } else {
      saveDaysState();
      renderAll();
    }
  }

  function dropPoolStaffOnCentre(staffId, targetCentreId, targetSlotId = null) {
    if (!requireEditMode()) return;
    const droppedStaff = getStaffById(staffId);
    if (!canEditSlot(targetCentreId, droppedStaff)) {
      showToast('View Only: You can only edit your authorized centre/role');
      return;
    }
    const dayState = getDayState();
    const centres = ensureCustomCentres(dayState);
    const tgtCentre = centres.find((c) => c.id === targetCentreId);
    if (!tgtCentre) return;

    if (targetSlotId) {
      const targetSlot = tgtCentre.slots.find((s) => s.slotId === targetSlotId);
      const leaveSet = new Set(dayState.leaves);
      const campSet = new Set(dayState.camp.enabled ? dayState.camp.members : []);
      if (targetSlot && (leaveSet.has(targetSlot.staffId) || campSet.has(targetSlot.staffId))) {
        dayState.overrides[targetSlotId] = staffId;
        saveDaysState();
        renderAll();
        showToast(`Assigned ${getStaffById(staffId)?.name} as replacement in ${tgtCentre.name}`);
        return;
      }
    }

    const alreadyInCentre = tgtCentre.slots.some((s) => s.staffId === staffId);
    if (alreadyInCentre) {
      showToast(`${getStaffById(staffId)?.name} is already in ${tgtCentre.name}`);
      return;
    }

    const newSlotId = `${targetCentreId}_${staffId}_${Date.now()}`;
    tgtCentre.slots.push({
      slotId: newSlotId,
      staffId,
      timing: 'Timing TBD',
    });
    saveDaysState();
    renderAll();
    showToast(`Added ${getStaffById(staffId)?.name} to ${tgtCentre.name}`);
  }

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.remove('hidden');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toastEl.classList.add('hidden');
    }, 2600);
  }

  /**
   * Computes the resolved schedule for the current day, including role-aware
   * automatic replacements and cross-centre coverage tracking.
   */
  function computeResolvedSchedule(dayState) {
    const leaveSet = new Set(dayState.leaves);
    const campMembers = dayState.camp.enabled
      ? dayState.camp.members.filter((id) => id && !leaveSet.has(id))
      : [];
    const campSet = new Set(campMembers);

    const dayCentres = getCentresForDay(dayState);

    const activeCentreStaffIds = new Set();
    dayCentres.forEach((centre) => {
      centre.slots.forEach((slot) => {
        if (!leaveSet.has(slot.staffId) && !campSet.has(slot.staffId)) {
          activeCentreStaffIds.add(slot.staffId);
        }
      });
    });

    const usedReplacements = new Set();
    const coveringMap = new Map(); // staffId -> centreName

    // Pre-register active manual overrides only for slots that currently need replacement
    dayCentres.forEach((centre) => {
      centre.slots.forEach((slot) => {
        if (leaveSet.has(slot.staffId) || campSet.has(slot.staffId)) {
          const repId = dayState.overrides[slot.slotId];
          if (repId && !leaveSet.has(repId) && !campSet.has(repId)) {
            usedReplacements.add(repId);
          }
        }
      });
    });

    // Role-aware auto replacement
    function pickAutoReplacement(slot) {
      const originalStaff = getStaffById(slot.staffId);
      if (!originalStaff) return null;

      const isAvailable = (candidate) =>
        candidate.id !== slot.staffId &&
        candidate.role !== 'Driver' &&
        !leaveSet.has(candidate.id) &&
        !campSet.has(candidate.id) &&
        !usedReplacements.has(candidate.id);

      const matchesRoleRule = (candidate) => {
        if (originalStaff.role === 'Security') return candidate.role === 'Security';
        if (originalStaff.role === 'Support Staff') return candidate.role === 'Support Staff';
        return candidate.category === originalStaff.category;
      };

      // 1. Floating / unassigned staff matching rule
      const floatingSameCat = STAFF_ROSTER.filter(
        (s) =>
          matchesRoleRule(s) &&
          !activeCentreStaffIds.has(s.id) &&
          isAvailable(s)
      );
      if (floatingSameCat.length > 0) {
        return floatingSameCat.find((s) => s.role === originalStaff.role) || floatingSameCat[0];
      }

      // 2. For MLOPs: check any available floating or other MLOP
      if (originalStaff.category === 'mlop') {
        const availableMlops = STAFF_ROSTER.filter(
          (s) => s.category === 'mlop' && isAvailable(s)
        );
        if (availableMlops.length > 0) return availableMlops[0];
      }

      // 3. Same role/category staff from another centre (if no floating staff left)
      const sameCatAny = STAFF_ROSTER.filter(
        (s) => matchesRoleRule(s) && isAvailable(s)
      );
      if (sameCatAny.length > 0) {
        return sameCatAny.find((s) => s.role === originalStaff.role) || sameCatAny[0];
      }

      return null;
    }

    const resolvedCentres = dayCentres.map((centre) => {
      const resolvedSlots = centre.slots.map((slot) => {
        const staff = getStaffById(slot.staffId);
        const isOnLeave = leaveSet.has(slot.staffId);
        const isInCamp = !isOnLeave && campSet.has(slot.staffId);
        const isDriver = staff?.role === 'Driver';
        const needsReplacement = (isOnLeave || isInCamp) && !isDriver;

        let replacement = null;
        let replacementType = 'none';

        if (needsReplacement) {
          const manualId = dayState.overrides[slot.slotId];
          if (manualId !== undefined) {
            if (manualId && !leaveSet.has(manualId) && !campSet.has(manualId)) {
              replacement = getStaffById(manualId);
              replacementType = 'manual';
              coveringMap.set(manualId, centre.name);
            } else {
              replacementType = 'unfilled';
            }
          } else {
            const autoStaff = pickAutoReplacement(slot);
            if (autoStaff) {
              replacement = autoStaff;
              replacementType = 'auto';
              usedReplacements.add(autoStaff.id);
              coveringMap.set(autoStaff.id, centre.name);
            } else {
              replacementType = 'unfilled';
            }
          }
        }

        return {
          ...slot,
          timing: getSlotTiming(slot),
          staff,
          isOnLeave,
          isInCamp,
          needsReplacement,
          replacement,
          replacementType,
        };
      });

      return {
        ...centre,
        slots: resolvedSlots,
      };
    });

    // Second pass: mark home slot as moved if covering another centre
    const finalCentres = resolvedCentres.map((centre) => {
      const updatedSlots = centre.slots.map((slot) => {
        const coveringTarget = coveringMap.get(slot.staffId);
        const isMovedCovering =
          !slot.isOnLeave &&
          !slot.isInCamp &&
          Boolean(coveringTarget) &&
          coveringTarget !== centre.name;

        return {
          ...slot,
          isMovedCovering,
          coveringTarget: isMovedCovering ? coveringTarget : null,
        };
      });

      const activeHeadcount = updatedSlots.filter((s) => {
        if (s.isMovedCovering) return false;
        return !s.needsReplacement || s.replacement !== null;
      }).length;

      return {
        ...centre,
        slots: updatedSlots,
        activeHeadcount,
      };
    });

    return {
      leaveSet,
      campMembers,
      campSet,
      usedReplacements,
      coveringMap,
      resolvedCentres: finalCentres,
    };
  }

  function matchesFilter(staff) {
    if (activeFilter === 'all') return true;
    return staff?.category === activeFilter;
  }

  function matchesCentre(centreId) {
    if (activeCentreFilter === 'all') return true;
    return centreId === activeCentreFilter;
  }

  let activeView = 'centres'; // 'centres' | 'calendar' | 'hr'
  let mainCalYear = Number(currentDate.split('-')[0]);
  let mainCalMonth = Number(currentDate.split('-')[1]) - 1;
  let hrMonthYear = Number(currentDate.split('-')[0]);
  let hrMonthIdx = Number(currentDate.split('-')[1]) - 1;
  let hrSearchQuery = '';

  function setMainView(view) {
    activeView = view;
    viewSwitcher.querySelectorAll('.view-tab').forEach((t) => {
      t.classList.toggle('active', t.dataset.view === view);
    });
    centresGrid.classList.toggle('hidden', view !== 'centres');
    mainCalendarView.classList.toggle('hidden', view !== 'calendar');
    if (mainHrView) mainHrView.classList.toggle('hidden', view !== 'hr');
    if (view === 'calendar') {
      const [y, m] = currentDate.split('-').map(Number);
      mainCalYear = y;
      mainCalMonth = m - 1;
      renderMainCalendar();
    } else if (view === 'hr') {
      renderHrDashboard();
    }
  }

  function computeHrMonthlyData() {
    const mm = String(hrMonthIdx + 1).padStart(2, '0');
    const monthPrefix = `${hrMonthYear}-${mm}-`;
    const monthTitle = new Date(hrMonthYear, hrMonthIdx, 1).toLocaleDateString('en-IN', {
      month: 'long',
      year: 'numeric',
    });

    const staffMap = new Map();
    STAFF_ROSTER.forEach((s) => {
      const home = BASE_CENTRES.find((c) => c.slots.some((sl) => sl.staffId === s.id));
      staffMap.set(s.id, {
        staff: s,
        centreName: home ? home.name : 'Standby Pool',
        fullLeaves: 0,
        permissions: 0,
        dates: [],
      });
    });

    const centreCounts = {};
    BASE_CENTRES.forEach((c) => {
      centreCounts[c.name] = { leaves: 0, permissions: 0 };
    });
    centreCounts['Standby Pool'] = { leaves: 0, permissions: 0 };

    const deptCounts = {
      Doctors: { leaves: 0, permissions: 0 },
      Optoms: { leaves: 0, permissions: 0 },
      MLOPs: { leaves: 0, permissions: 0 },
      'Admin & OT': { leaves: 0, permissions: 0 },
      'Support & Security': { leaves: 0, permissions: 0 },
    };

    const catToLabel = {
      doctor: 'Doctors',
      optom: 'Optoms',
      mlop: 'MLOPs',
      admin_ot: 'Admin & OT',
      support: 'Support & Security',
    };

    let totalFullLeaves = 0;
    let totalPermissions = 0;
    let pendingRequests = 0;

    Object.keys(allDaysState)
      .filter((d) => d.startsWith(monthPrefix))
      .sort()
      .forEach((dateStr) => {
        const st = allDaysState[dateStr];
        if (!st) return;
        pendingRequests += (st.borrowRequests || []).filter((r) => r.status === 'pending').length;

        (st.leaves || []).forEach((staffId) => {
          const rec = staffMap.get(staffId);
          if (!rec) return;
          const info = getLeaveDurationInfo(st, staffId);
          const isPerm = info.mode === 'Custom';
          const shortDate = dateStr.slice(8, 10);
          if (isPerm) {
            rec.permissions += 1;
            totalPermissions += 1;
            rec.dates.push(`${shortDate} (${info.label})`);
            centreCounts[rec.centreName].permissions += 1;
            deptCounts[catToLabel[rec.staff.category]].permissions += 1;
          } else {
            rec.fullLeaves += 1;
            totalFullLeaves += 1;
            rec.dates.push(`${shortDate} (Full)`);
            centreCounts[rec.centreName].leaves += 1;
            deptCounts[catToLabel[rec.staff.category]].leaves += 1;
          }
        });
      });

    const rows = Array.from(staffMap.values()).sort(
      (a, b) => b.fullLeaves + b.permissions - (a.fullLeaves + a.permissions) || a.staff.name.localeCompare(b.staff.name)
    );

    return {
      monthTitle,
      monthPrefix: `${hrMonthYear}-${mm}`,
      totalFullLeaves,
      totalPermissions,
      pendingRequests,
      centreCounts,
      deptCounts,
      rows,
    };
  }

  function renderHrDashboard() {
    if (!mainHrView || !currentUser?.isAdmin) return;
    const hrData = computeHrMonthlyData();
    hrMonthLabel.textContent = hrData.monthTitle;

    hrSummaryCards.innerHTML = `
      <div class="kpi-card">
        <span class="kpi-label">Total Staff</span>
        <strong class="kpi-value">${STAFF_ROSTER.length}</strong>
        <span class="kpi-sub">Active roster</span>
      </div>
      <div class="kpi-card kpi-danger">
        <span class="kpi-label">Full-Day Leaves</span>
        <strong class="kpi-value">${hrData.totalFullLeaves}</strong>
        <span class="kpi-sub">In ${hrData.monthTitle}</span>
      </div>
      <div class="kpi-card kpi-warning">
        <span class="kpi-label">Permissions (Hourly)</span>
        <strong class="kpi-value">${hrData.totalPermissions}</strong>
        <span class="kpi-sub">Custom time leaves</span>
      </div>
      <div class="kpi-card kpi-info">
        <span class="kpi-label">Pending Requests</span>
        <strong class="kpi-value">${hrData.pendingRequests}</strong>
        <span class="kpi-sub">Borrow approvals</span>
      </div>
    `;

    const centreRows = Object.entries(hrData.centreCounts)
      .map(
        ([name, c]) => `
        <div class="hr-stat-row">
          <strong>${escapeHtml(name)}</strong>
          <span><strong>${c.leaves}</strong> Leave(s) &middot; <strong>${c.permissions}</strong> Permission(s)</span>
        </div>`
      )
      .join('');

    const deptRows = Object.entries(hrData.deptCounts)
      .map(
        ([name, c]) => `
        <div class="hr-stat-row">
          <strong>${escapeHtml(name)}</strong>
          <span><strong>${c.leaves}</strong> Leave(s) &middot; <strong>${c.permissions}</strong> Permission(s)</span>
        </div>`
      )
      .join('');

    hrBreakdownGrid.innerHTML = `
      <div class="hr-breakdown-card">
        <h3>Centre-Wise Breakdown</h3>
        <div class="hr-stat-list">${centreRows}</div>
      </div>
      <div class="hr-breakdown-card">
        <h3>Department-Wise Breakdown</h3>
        <div class="hr-stat-list">${deptRows}</div>
      </div>
    `;

    const q = hrSearchQuery.trim().toLowerCase();
    const filtered = hrData.rows.filter(
      (r) =>
        !q ||
        r.staff.name.toLowerCase().includes(q) ||
        r.centreName.toLowerCase().includes(q) ||
        r.staff.role.toLowerCase().includes(q)
    );

    hrTableSubtitle.textContent = `Showing ${filtered.length} of ${hrData.rows.length} staff`;
    hrTableBody.innerHTML = filtered
      .map(
        (r) => `
        <tr>
          <td><strong>${escapeHtml(r.staff.name)}</strong></td>
          <td>${escapeHtml(r.centreName)}</td>
          <td><span class="badge ${getRoleBadgeClass(r.staff.role)}">${escapeHtml(r.staff.role)}</span></td>
          <td>${r.fullLeaves > 0 ? `<span class="badge badge-leave">${r.fullLeaves}</span>` : '0'}</td>
          <td>${r.permissions > 0 ? `<span class="badge badge-auto">${r.permissions}</span>` : '0'}</td>
          <td>${r.dates.length ? escapeHtml(r.dates.join(', ')) : '<span class="section-hint">—</span>'}</td>
        </tr>`
      )
      .join('');
  }

  function downloadHrMonthlyCsv() {
    const hrData = computeHrMonthlyData();
    const csvRows = [
      ['Month', 'Staff Name', 'Home Centre', 'Role', 'Full-Day Leaves', 'Permissions (Hourly)', 'Dates'],
    ];
    hrData.rows.forEach((r) => {
      csvRows.push([
        hrData.monthTitle,
        r.staff.name,
        r.centreName,
        r.staff.role,
        r.fullLeaves,
        r.permissions,
        r.dates.join('; ') || '-',
      ]);
    });
    const csvContent =
      '\uFEFF' +
      csvRows.map((row) => row.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\r\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ZMEC_HR_Leave_Register_${hrData.monthPrefix}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast(`Exported ZMEC_HR_Leave_Register_${hrData.monthPrefix}.csv`);
  }

  function renderMainCalendar() {
    const todayISO = getTodayISO();
    const firstDay = new Date(mainCalYear, mainCalMonth, 1);
    const daysInMonth = new Date(mainCalYear, mainCalMonth + 1, 0).getDate();
    const startWeekday = firstDay.getDay();
    const leadingBlanks = startWeekday === 0 ? 6 : startWeekday - 1;

    mainCalMonthLabel.textContent = firstDay.toLocaleDateString('en-IN', {
      month: 'long',
      year: 'numeric',
    });

    mainCalendarGrid.innerHTML = '';

    for (let i = 0; i < leadingBlanks; i += 1) {
      const blank = document.createElement('div');
      blank.className = 'main-cal-day cal-empty';
      mainCalendarGrid.appendChild(blank);
    }

    const mm = String(mainCalMonth + 1).padStart(2, '0');
    for (let day = 1; day <= daysInMonth; day += 1) {
      const dd = String(day).padStart(2, '0');
      const dateStr = `${mainCalYear}-${mm}-${dd}`;
      const state = allDaysState[dateStr];
      const dayCentres = getCentresForDay(state || {}, dateStr);
      const leaveIds = state?.leaves || [];

      // Filter leaves by activeCentreFilter & activeFilter
      const visibleLeaves = [];
      const seen = new Set();
      dayCentres.forEach((c) => {
        if (!matchesCentre(c.id)) return;
        c.slots.forEach((sl) => {
          if (!leaveIds.includes(sl.staffId) || seen.has(sl.staffId)) return;
          const st = getStaffById(sl.staffId);
          if (!st || !matchesFilter(st)) return;
          seen.add(sl.staffId);
          visibleLeaves.push(st);
        });
      });
      if (activeCentreFilter === 'all') {
        leaveIds.forEach((id) => {
          if (seen.has(id)) return;
          const st = getStaffById(id);
          if (st && matchesFilter(st)) visibleLeaves.push(st);
        });
      }

      const cell = document.createElement('button');
      cell.type = 'button';
      cell.className = 'main-cal-day';
      if (dateStr === todayISO) cell.classList.add('cal-today');
      if (dateStr === currentDate) cell.classList.add('cal-active-day');

      const maxShow = 3;
      const pillsHtml = visibleLeaves
        .slice(0, maxShow)
        .map(
          (st) =>
            `<span class="main-cal-pill"><span class="role-dot ${getRoleBadgeClass(st.role)}"></span>${escapeHtml(st.name)}</span>`
        )
        .join('');
      const moreHtml =
        visibleLeaves.length > maxShow
          ? `<span class="cal-day-others">+${visibleLeaves.length - maxShow} more</span>`
          : '';

      const campActive = state?.camp?.enabled;
      const campHtml = campActive
        ? `<span class="main-cal-camp">Camp: ${escapeHtml(state.camp.name || 'Active')}</span>`
        : '';

      cell.title =
        visibleLeaves.length > 0
          ? `On Leave: ${visibleLeaves.map((s) => s.name).join(', ')}`
          : 'Click to open schedule';

      cell.innerHTML = `
        <div class="main-cal-top">
          <span class="main-cal-num">${day}</span>
          ${visibleLeaves.length > 0 ? `<span class="main-cal-count">${visibleLeaves.length}</span>` : ''}
        </div>
        <div class="main-cal-pills">
          ${pillsHtml}
          ${moreHtml}
          ${campHtml}
        </div>
      `;

      cell.addEventListener('click', () => {
        currentDate = dateStr;
        setMainView('centres');
        renderAll();
      });

      mainCalendarGrid.appendChild(cell);
    }
  }

  // Rendering
  function renderAll() {
    dateInput.value = currentDate;
    const dayState = getDayState();
    const resolved = computeResolvedSchedule(dayState);

    renderKPIs(dayState, resolved);
    renderCentres(dayState, resolved);
    renderCampSection(dayState, resolved);
    renderStaffPool(dayState, resolved);
    renderBorrowRequests(dayState);
    renderActivityLog(dayState);
    renderPrintMeta(dayState, resolved);
    applyEditModeUI();
    if (activeView === 'calendar') {
      renderMainCalendar();
    } else if (activeView === 'hr') {
      renderHrDashboard();
    }
    if (plannedLeaveModal && !plannedLeaveModal.classList.contains('hidden')) {
      renderPlannedCalendar();
    }
  }

  function renderBorrowRequests(dayState) {
    if (!requestsList || !requestsCountBadge) return;
    const reqs = dayState.borrowRequests || [];
    const pendingCount = reqs.filter((r) => r.status === 'pending').length;
    requestsCountBadge.textContent = pendingCount;
    requestsCountBadge.className = `badge ${pendingCount > 0 ? 'badge-auto' : 'badge-neutral'}`;

    if (reqs.length === 0) {
      requestsList.innerHTML = '<span class="section-hint">No borrow requests today.</span>';
      return;
    }

    requestsList.innerHTML = reqs
      .map((r) => {
        const st = getStaffById(r.staffId);
        const canApprove = r.status === 'pending' && canApproveRequest(r);
        const statusPill =
          r.status === 'pending'
            ? '<span class="badge badge-auto">Pending</span>'
            : r.status === 'approved'
              ? '<span class="badge badge-ok">Approved</span>'
              : '<span class="badge badge-leave">Rejected</span>';

        return `
          <div class="request-card ${r.status === 'pending' ? 'req-pending' : ''}">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
              <strong>${escapeHtml(st?.name || r.staffId)}</strong>
              ${statusPill}
            </div>
            <div>${escapeHtml(r.fromCentreName)} &rarr; <strong>${escapeHtml(r.toCentreName)}</strong></div>
            <div class="section-hint">Requested by ${escapeHtml(r.requestedBy)} at ${escapeHtml(r.createdAt)}</div>
            ${
              canApprove
                ? `<div class="request-actions">
                     <button type="button" class="btn btn-primary btn-sm req-approve-btn" data-req-id="${r.id}">Approve</button>
                     <button type="button" class="btn btn-danger-ghost btn-sm req-reject-btn" data-req-id="${r.id}">Reject</button>
                   </div>`
                : ''
            }
          </div>
        `;
      })
      .join('');

    requestsList.querySelectorAll('.req-approve-btn').forEach((btn) => {
      btn.addEventListener('click', () => handleBorrowDecision(btn.dataset.reqId, 'approved'));
    });
    requestsList.querySelectorAll('.req-reject-btn').forEach((btn) => {
      btn.addEventListener('click', () => handleBorrowDecision(btn.dataset.reqId, 'rejected'));
    });
  }

  function renderActivityLog(dayState) {
    if (!activityLogList || !activityCountBadge) return;
    const logs = dayState.activityLog || [];
    activityCountBadge.textContent = logs.length;
    if (logs.length === 0) {
      activityLogList.innerHTML = '<span class="section-hint">No changes recorded today.</span>';
      return;
    }
    activityLogList.innerHTML = logs
      .map(
        (item) => `
        <div class="activity-item">
          <span class="activity-time">${escapeHtml(item.time)}</span>
          <span>${escapeHtml(item.text)}</span>
        </div>`
      )
      .join('');
  }

  function renderKPIs(dayState, resolved) {
    const total = STAFF_ROSTER.length;
    const leaveCount = resolved.leaveSet.size;
    const presentCount = total - leaveCount;

    const docCount = STAFF_ROSTER.filter((s) => s.category === 'doctor').length;
    const optomCount = STAFF_ROSTER.filter((s) => s.category === 'optom').length;
    const mlopCount = STAFF_ROSTER.filter((s) => s.category === 'mlop').length;
    const otherCount = total - docCount - optomCount - mlopCount;

    let replacedCount = 0;
    let unfilledCount = 0;
    resolved.resolvedCentres.forEach((c) => {
      c.slots.forEach((s) => {
        if (s.needsReplacement) {
          if (s.replacement) replacedCount += 1;
          else unfilledCount += 1;
        }
      });
    });

    document.getElementById('kpiTotal').textContent = total;
    document.getElementById('kpiTotalSub').textContent =
      `${docCount} Dr · ${optomCount} Optom · ${mlopCount} MLOP · ${otherCount} Staff`;
    document.getElementById('kpiPresent').textContent = presentCount;
    document.getElementById('kpiLeave').textContent = leaveCount;

    const leaveNames = Array.from(resolved.leaveSet)
      .map((id) => getStaffById(id)?.name)
      .filter(Boolean);
    document.getElementById('kpiLeaveNames').textContent =
      leaveNames.length > 0 ? leaveNames.join(', ') : 'None';

    document.getElementById('kpiReplaced').textContent = replacedCount;
    document.getElementById('kpiReplacedSub').textContent =
      unfilledCount > 0
        ? `${unfilledCount} unfilled gap(s)!`
        : replacedCount > 0
          ? 'All covered'
          : 'All default';

    const campCount = resolved.campMembers.length;
    document.getElementById('kpiCamp').textContent = dayState.camp.enabled
      ? dayState.camp.name || 'Active'
      : 'No Camp';
    document.getElementById('kpiCampSub').textContent = dayState.camp.enabled
      ? `${campCount} staff assigned`
      : '0 assigned';
  }

  function renderCentres(dayState, resolved) {
    centresGrid.innerHTML = '';

    let renderedCount = 0;
    resolved.resolvedCentres.forEach((centre) => {
      if (!matchesCentre(centre.id)) return;
      const visibleSlots = centre.slots.filter((slot) => matchesFilter(slot.staff));
      renderedCount += 1;

      const centreEditable = canEditCentre(centre.id);
      const card = document.createElement('article');
      card.className = 'centre-card';
      card.dataset.centreId = centre.id;

      const statusOk = centre.activeHeadcount >= centre.minRequired;
      const headerHtml = `
        <div class="centre-card-header">
          <div class="centre-title">
            <h3>${centre.name}</h3>
            <span class="badge ${statusOk ? 'badge-ok' : 'badge-leave'}">
              ${centre.activeHeadcount}/${centre.slots.length} Active
            </span>
          </div>
          <div style="display:flex;align-items:center;gap:6px;">
            ${!centreEditable ? '<span class="badge badge-neutral">View Only</span>' : ''}
            <span class="badge badge-neutral">Min ${centre.minRequired}</span>
          </div>
        </div>
      `;

      const slotsWrapper = document.createElement('div');
      slotsWrapper.className = 'centre-slots';

      if (visibleSlots.length === 0) {
        slotsWrapper.innerHTML = `<div class="no-camp-state" style="padding:14px;">No staff in this filter${centreEditable ? ' &mdash; drag &amp; drop here to assign.' : '.'}</div>`;
      }

      // Group visible slots under branch section headings
      BRANCH_SECTIONS.forEach((sectionName) => {
        const sectionSlots = visibleSlots.filter(
          (slot) => getBranchSection(slot.staff.role) === sectionName
        );
        if (sectionSlots.length === 0) return;

        const headingEl = document.createElement('div');
        headingEl.className = 'branch-section-heading';
        headingEl.textContent = `${sectionName} (${sectionSlots.length})`;
        slotsWrapper.appendChild(headingEl);

        sectionSlots.forEach((slot) => {
          const slotEditable = canEditSlot(centre.id, slot.staff);
          const isLocked = (dayState.lockedStaff || []).includes(slot.staff.id);
          const canDragSlot = Boolean(currentUser && !currentUser.isGuest && (currentUser.scopeCategory === 'all' || slot.staff.category === currentUser.scopeCategory));
          const roleCls = getRoleBadgeClass(slot.staff.role);
          const row = document.createElement('div');
          row.className = `slot-row accent-${roleCls}`;
          row.draggable = canDragSlot;
          if (!slotEditable) row.classList.add('slot-readonly');
          row.dataset.centreId = centre.id;
          row.dataset.slotId = slot.slotId;
          if (slot.isOnLeave) row.classList.add('is-leave');
          else if (slot.isInCamp) row.classList.add('is-camp');
          else if (slot.isMovedCovering) row.classList.add('is-moved');

          const leaveInfo = slot.isOnLeave ? getLeaveDurationInfo(dayState, slot.staff.id) : null;
          const statusBadge = slot.isOnLeave
            ? `<span class="badge badge-leave">On Leave (${escapeHtml(leaveInfo.label)})</span>`
            : slot.isInCamp
              ? `<span class="badge badge-camp">In Camp</span>`
              : slot.isMovedCovering
                ? `<span class="badge badge-auto">Covering ${slot.coveringTarget}</span>`
                : `<span class="badge badge-ok">Present</span>`;

          let replacementHtml = '';
          if (slot.needsReplacement || (slot.isOnLeave && slot.staff.role === 'Driver')) {
            const leaveDurationHtml = slot.isOnLeave
              ? `<div class="leave-duration-row no-print">
                   <span class="replacement-label">Leave Time:</span>
                   <select class="select-input leave-type-select" data-staff-id="${slot.staff.id}" aria-label="Leave duration for ${slot.staff.name}">
                     <option value="Full Day" ${leaveInfo.mode === 'Full Day' ? 'selected' : ''}>Full Day</option>
                     <option value="Custom" ${leaveInfo.mode === 'Custom' ? 'selected' : ''}>Custom</option>
                   </select>
                   ${
                     leaveInfo.mode === 'Custom'
                       ? `<select class="select-input leave-time-select leave-from-select" data-staff-id="${slot.staff.id}" aria-label="Leave from time">${buildTimeSelectOptions(leaveInfo.from)}</select>
                          <span class="leave-time-sep">to</span>
                          <select class="select-input leave-time-select leave-to-select" data-staff-id="${slot.staff.id}" aria-label="Leave to time">${buildTimeSelectOptions(leaveInfo.to)}</select>`
                       : ''
                   }
                 </div>`
              : '';

            if (slot.staff.role === 'Driver') {
              replacementHtml = `
                <div class="replacement-box">
                  ${leaveDurationHtml}
                  <div class="replacement-status-row">
                    <span class="replacement-label" style="color: var(--text-muted);">No replacement required for Driver</span>
                  </div>
                </div>
              `;
            } else {
              const repBadge =
                slot.replacementType === 'auto'
                  ? `<span class="badge badge-auto">Auto Replaced</span>`
                  : slot.replacementType === 'manual'
                    ? `<span class="badge badge-manual">Manual Override</span>`
                    : `<span class="badge badge-unfilled">Unfilled</span>`;

              const optionsHtml = buildReplacementOptions(slot, resolved);

              replacementHtml = `
                <div class="replacement-box">
                  ${leaveDurationHtml}
                  <div class="replacement-status-row">
                    <span class="replacement-label">
                      Replacement:
                      <strong>${slot.replacement ? slot.replacement.name : 'None Available'}</strong>
                      ${slot.replacement ? `<span class="role-dot ${getRoleBadgeClass(slot.replacement.role)}" data-role="${escapeHtml(slot.replacement.role)}" title="${escapeHtml(slot.replacement.role)}"></span>` : ''}
                    </span>
                    ${repBadge}
                  </div>
                  <div class="replacement-controls no-print">
                    <select class="select-input replacement-select" data-slot-id="${slot.slotId}" aria-label="Manual replacement for ${slot.staff.name}">
                      ${optionsHtml}
                    </select>
                    ${
                      dayState.overrides[slot.slotId] !== undefined
                        ? `<button type="button" class="btn btn-ghost btn-sm reset-override-btn" data-slot-id="${slot.slotId}" title="Revert to Automatic Replacement">Auto</button>`
                        : ''
                    }
                  </div>
                </div>
              `;
            }
          }

          row.innerHTML = `
            <div class="slot-top">
              <div class="staff-identity">
                <div class="staff-name-line">
                  <span class="drag-handle no-print" title="Drag to move or rearrange">&#8942;&#8942;</span>
                  <button type="button" class="staff-name-btn" data-staff-id="${slot.staff.id}" title="${escapeHtml(slot.staff.role)} — Click to open Leave Calendar">${slot.staff.name}</button>
                  ${statusBadge}
                  ${isLocked ? '<span class="badge badge-locked">&#128274; Locked</span>' : ''}
                </div>
                <span class="timing-pill">&#128338; ${escapeHtml(slot.timing)}</span>
              </div>
              <div class="slot-actions-group no-print">
                ${
                  canLockStaff(centre.id)
                    ? `<button
                        type="button"
                        class="lock-toggle-btn ${isLocked ? 'active' : ''}"
                        data-staff-id="${slot.staff.id}"
                        data-centre-id="${centre.id}"
                        title="${isLocked ? 'Unlock staff so other centres can borrow without approval' : 'Lock staff (requires approval to borrow)'}"
                      >
                        ${isLocked ? '&#128274; Locked' : '&#128275; Lock'}
                      </button>`
                    : ''
                }
                <button
                  type="button"
                  class="leave-toggle-btn ${slot.isOnLeave ? 'active' : ''}"
                  data-staff-id="${slot.staff.id}"
                >
                  ${slot.isOnLeave ? 'On Leave' : 'Mark Leave'}
                </button>
              </div>
            </div>
            ${replacementHtml}
          `;

          slotsWrapper.appendChild(row);
        });
      });

      card.innerHTML = headerHtml;
      card.appendChild(slotsWrapper);

      centresGrid.appendChild(card);
    });

    centresGrid.classList.toggle('single-centre', renderedCount === 1);

    // Bind slot events
    centresGrid.querySelectorAll('.staff-name-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        openPlannedLeaveModal(btn.dataset.staffId);
      });
    });

    centresGrid.querySelectorAll('.leave-toggle-btn').forEach((btn) => {
      btn.addEventListener('click', () => toggleLeave(btn.dataset.staffId));
    });

    centresGrid.querySelectorAll('.lock-toggle-btn').forEach((btn) => {
      btn.addEventListener('click', () => toggleStaffLock(btn.dataset.staffId, btn.dataset.centreId));
    });

    centresGrid.querySelectorAll('.replacement-select').forEach((sel) => {
      sel.addEventListener('change', (e) => {
        if (!requireEditMode()) {
          renderAll();
          return;
        }
        const slotId = sel.dataset.slotId;
        const val = e.target.value;
        const dayState = getDayState();
        if (val === '__AUTO__') {
          delete dayState.overrides[slotId];
          logActivity(currentDate, `Reverted ${slotId} to Auto Replace`);
        } else {
          dayState.overrides[slotId] = val;
          const rep = getStaffById(val);
          logActivity(currentDate, `Manual replacement: ${rep ? rep.name : 'Unfilled'}`);
        }
        saveDaysState();
        renderAll();
      });
    });

    centresGrid.querySelectorAll('.reset-override-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const dayState = getDayState();
        delete dayState.overrides[btn.dataset.slotId];
        saveDaysState();
        renderAll();
      });
    });

    centresGrid.querySelectorAll('.leave-type-select').forEach((sel) => {
      sel.addEventListener('change', (e) => {
        const staffId = sel.dataset.staffId;
        const dayState = getDayState();
        const prev = dayState.leaveDurations[staffId] || {};
        dayState.leaveDurations[staffId] = {
          mode: e.target.value,
          from: prev.from || '10:00 AM',
          to: prev.to || '11:00 AM',
        };
        saveDaysState();
        renderAll();
      });
    });

    centresGrid.querySelectorAll('.leave-from-select').forEach((sel) => {
      sel.addEventListener('change', (e) => {
        const staffId = sel.dataset.staffId;
        const dayState = getDayState();
        const prev = dayState.leaveDurations[staffId] || {};
        dayState.leaveDurations[staffId] = {
          mode: 'Custom',
          from: e.target.value,
          to: prev.to || '11:00 AM',
        };
        saveDaysState();
        renderAll();
      });
    });

    centresGrid.querySelectorAll('.leave-to-select').forEach((sel) => {
      sel.addEventListener('change', (e) => {
        const staffId = sel.dataset.staffId;
        const dayState = getDayState();
        const prev = dayState.leaveDurations[staffId] || {};
        dayState.leaveDurations[staffId] = {
          mode: 'Custom',
          from: prev.from || '10:00 AM',
          to: e.target.value,
        };
        saveDaysState();
        renderAll();
      });
    });

    // Drag & Drop for slot rows and centre cards
    centresGrid.querySelectorAll('.slot-row').forEach((row) => {
      row.addEventListener('dragstart', (e) => {
        row.classList.add('dragging');
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData(
          'application/json',
          JSON.stringify({
            type: 'slot',
            centreId: row.dataset.centreId,
            slotId: row.dataset.slotId,
          })
        );
      });

      row.addEventListener('dragend', () => {
        row.classList.remove('dragging');
        centresGrid.querySelectorAll('.drag-over, .drag-over-slot').forEach((el) => {
          el.classList.remove('drag-over', 'drag-over-slot');
        });
      });

      row.addEventListener('dragover', (e) => {
        e.preventDefault();
        row.classList.add('drag-over-slot');
      });

      row.addEventListener('dragleave', () => {
        row.classList.remove('drag-over-slot');
      });

      row.addEventListener('drop', (e) => {
        e.preventDefault();
        e.stopPropagation();
        row.classList.remove('drag-over-slot');
        try {
          const payload = JSON.parse(e.dataTransfer.getData('application/json'));
          if (payload.type === 'slot') {
            if (payload.slotId !== row.dataset.slotId) {
              moveSlotBetweenCentres(
                payload.centreId,
                payload.slotId,
                row.dataset.centreId,
                row.dataset.slotId
              );
            }
          } else if (payload.type === 'pool') {
            dropPoolStaffOnCentre(payload.staffId, row.dataset.centreId, row.dataset.slotId);
          }
        } catch {
          // ignore
        }
      });
    });

    centresGrid.querySelectorAll('.centre-card').forEach((card) => {
      card.addEventListener('dragover', (e) => {
        e.preventDefault();
        card.classList.add('drag-over');
      });

      card.addEventListener('dragleave', (e) => {
        if (!card.contains(e.relatedTarget)) {
          card.classList.remove('drag-over');
        }
      });

      card.addEventListener('drop', (e) => {
        e.preventDefault();
        card.classList.remove('drag-over');
        try {
          const payload = JSON.parse(e.dataTransfer.getData('application/json'));
          if (payload.type === 'slot') {
            moveSlotBetweenCentres(payload.centreId, payload.slotId, card.dataset.centreId);
          } else if (payload.type === 'pool') {
            dropPoolStaffOnCentre(payload.staffId, card.dataset.centreId);
          }
        } catch {
          // ignore
        }
      });
    });
  }

  function buildReplacementOptions(slot, resolved) {
    const dayState = getDayState();
    const isAuto = dayState.overrides[slot.slotId] === undefined;
    const currentManual = dayState.overrides[slot.slotId];

    let html = `<option value="__AUTO__" ${isAuto ? 'selected' : ''}>-- Auto Replace (Recommended) --</option>`;
    html += `<option value="" ${!isAuto && currentManual === '' ? 'selected' : ''}>-- Leave Unfilled --</option>`;

    let groups = [
      { label: 'MLOPs', filter: (s) => s.category === 'mlop' },
      { label: 'Admin, Centre Heads & OT', filter: (s) => s.category === 'admin_ot' },
    ];

    if (slot.staff.role === 'Doctor') {
      groups = [{ label: 'Doctors', filter: (s) => s.category === 'doctor' }];
    } else if (slot.staff.category === 'optom') {
      groups = [{ label: 'Optoms', filter: (s) => s.category === 'optom' }];
    } else if (slot.staff.role === 'Support Staff') {
      groups = [{ label: 'Support Staff', filter: (s) => s.role === 'Support Staff' }];
    } else if (slot.staff.role === 'Security') {
      groups = [{ label: 'Security', filter: (s) => s.role === 'Security' }];
    }

    groups.forEach((g) => {
      const members = STAFF_ROSTER.filter(
        (s) => g.filter(s) && s.id !== slot.staffId && s.role !== 'Driver'
      );
      if (members.length === 0) return;
      html += `<optgroup label="${g.label}">`;
      members.forEach((m) => {
        const onLeave = resolved.leaveSet.has(m.id);
        const inCamp = resolved.campSet.has(m.id);
        const disabled = onLeave || inCamp;
        const tag = onLeave ? ' (On Leave)' : inCamp ? ' (In Camp)' : '';
        const selected = !isAuto && currentManual === m.id ? 'selected' : '';
        html += `<option value="${m.id}" ${disabled ? 'disabled' : ''} ${selected}>${m.name} (${m.role})${tag}</option>`;
      });
      html += `</optgroup>`;
    });

    return html;
  }

  function renderCampSection(dayState, resolved) {
    const enabled = dayState.camp.enabled;
    campToggle.checked = enabled;
    noCampBtn.classList.toggle('active', !enabled);
    activeCampBtn.classList.toggle('active', enabled);

    if (!enabled) {
      campBody.innerHTML = `
        <div class="no-camp-state">
          <strong>No Camps Scheduled</strong><br />
          <span>Switch to <em>Camp Active</em> to assign 2&ndash;3 staff members.</span>
        </div>
      `;
      return;
    }

    const members = dayState.camp.members;
    const dayCentres = getCentresForDay(dayState);
    const centreAssignedInCamp = members
      .filter((id) => id && !resolved.leaveSet.has(id))
      .map((id) => getStaffById(id))
      .filter((s) => s && dayCentres.some((c) => c.slots.some((sl) => sl.staffId === s.id)));

    const warningHtml =
      centreAssignedInCamp.length > 0
        ? `<div class="camp-warning">
            <strong>Note:</strong> ${centreAssignedInCamp.map((s) => s.name).join(', ')}
            ${centreAssignedInCamp.length === 1 ? 'is' : 'are'} scheduled at a centre today &mdash; auto-replacement has been triggered.
          </div>`
        : '';

    const buildCampSelect = (idx, label, requiredHint) => {
      const currentVal = members[idx] || '';
      let opts = `<option value="">-- ${requiredHint} --</option>`;
      [
        { label: 'Doctors', cat: 'doctor' },
        { label: 'Optoms', cat: 'optom' },
        { label: 'MLOPs', cat: 'mlop' },
        { label: 'Admin & OT', cat: 'admin_ot' },
        { label: 'Support Staff', cat: 'support' },
      ].forEach((g) => {
        const list = STAFF_ROSTER.filter((s) => s.category === g.cat);
        opts += `<optgroup label="${g.label}">`;
        list.forEach((s) => {
          const onLeave = resolved.leaveSet.has(s.id);
          const alreadyPickedElsewhere = members.some((mId, mIdx) => mIdx !== idx && mId === s.id);
          const disabled = onLeave || alreadyPickedElsewhere;
          const note = onLeave ? ' (On Leave)' : alreadyPickedElsewhere ? ' (Selected)' : '';
          opts += `<option value="${s.id}" ${disabled ? 'disabled' : ''} ${currentVal === s.id ? 'selected' : ''}>${s.name} (${s.role})${note}</option>`;
        });
        opts += `</optgroup>`;
      });

      return `
        <div class="camp-slot-row">
          <label for="campMember${idx}">${label}</label>
          <select id="campMember${idx}" class="select-input camp-member-select" data-index="${idx}">
            ${opts}
          </select>
        </div>
      `;
    };

    campBody.innerHTML = `
      <div class="camp-form">
        <div class="camp-slot-row">
          <label for="campNameInput">Camp Location / Name (Optional)</label>
          <input
            type="text"
            id="campNameInput"
            class="text-input"
            placeholder="e.g., Community Eye Camp"
            value="${escapeHtml(dayState.camp.name || '')}"
          />
        </div>
        ${buildCampSelect(0, 'Camp Person 1', 'Select Staff 1')}
        ${buildCampSelect(1, 'Camp Person 2', 'Select Staff 2')}
        ${buildCampSelect(2, 'Camp Person 3 (Optional)', 'Optional 3rd Staff')}
        ${warningHtml}
      </div>
    `;

    document.getElementById('campNameInput').addEventListener('input', (e) => {
      dayState.camp.name = e.target.value;
      saveDaysState();
      renderKPIs(dayState, computeResolvedSchedule(dayState));
    });

    campBody.querySelectorAll('.camp-member-select').forEach((sel) => {
      sel.addEventListener('change', (e) => {
        const idx = Number(sel.dataset.index);
        dayState.camp.members[idx] = e.target.value;
        saveDaysState();
        renderAll();
      });
    });
  }

  function renderStaffPool(dayState, resolved) {
    const groups = [
      { title: 'Doctors', cat: 'doctor' },
      { title: 'Optoms', cat: 'optom' },
      { title: 'MLOPs', cat: 'mlop' },
      { title: 'Admin, Centre Heads & OT', cat: 'admin_ot' },
      { title: 'Support Staff & Security', cat: 'support' },
    ];

    const query = staffSearchQuery.trim().toLowerCase();
    staffPoolContainer.innerHTML = '';

    groups.forEach((g) => {
      if (currentUser && currentUser.scopeCategory !== 'all' && g.cat !== currentUser.scopeCategory) return;
      const members = STAFF_ROSTER.filter(
        (s) =>
          s.category === g.cat &&
          (!query || s.name.toLowerCase().includes(query) || s.role.toLowerCase().includes(query))
      );
      if (members.length === 0) return;

      const groupDiv = document.createElement('div');
      const chipsHtml = members
        .map((s) => {
          const onLeave = resolved.leaveSet.has(s.id);
          const inCamp = resolved.campSet.has(s.id);
          const covering = resolved.coveringMap.has(s.id);

          let cls = 'staff-chip';
          let suffix = '';
          if (onLeave) {
            cls += ' chip-leave';
            suffix = ' (Leave)';
          } else if (inCamp) {
            cls += ' chip-camp';
            suffix = ' (Camp)';
          } else if (covering) {
            cls += ' chip-covering';
            suffix = ' (Covering)';
          }

          return `<button type="button" draggable="true" class="${cls}" data-staff-id="${s.id}" title="${s.role} — Click to toggle Leave, or drag onto a centre">${s.name}${suffix}</button>`;
        })
        .join('');

      groupDiv.innerHTML = `
        <div class="pool-group-title">${g.title}</div>
        <div class="pool-chips">${chipsHtml}</div>
      `;
      staffPoolContainer.appendChild(groupDiv);
    });

    staffPoolContainer.querySelectorAll('.staff-chip').forEach((chip) => {
      chip.addEventListener('click', () => toggleLeave(chip.dataset.staffId));
      chip.addEventListener('dragstart', (e) => {
        chip.classList.add('dragging');
        e.dataTransfer.effectAllowed = 'copyMove';
        e.dataTransfer.setData(
          'application/json',
          JSON.stringify({
            type: 'pool',
            staffId: chip.dataset.staffId,
          })
        );
      });
      chip.addEventListener('dragend', () => {
        chip.classList.remove('dragging');
        centresGrid.querySelectorAll('.drag-over, .drag-over-slot').forEach((el) => {
          el.classList.remove('drag-over', 'drag-over-slot');
        });
      });
    });
  }

  function renderPrintMeta(dayState, resolved) {
    const leaveNames = Array.from(resolved.leaveSet)
      .map((id) => getStaffById(id)?.name)
      .filter(Boolean);
    const campNames = resolved.campMembers
      .map((id) => getStaffById(id)?.name)
      .filter(Boolean);

    const presentCount = STAFF_ROSTER.length - resolved.leaveSet.size;
    let replacedCount = 0;
    resolved.resolvedCentres.forEach((c) => {
      c.slots.forEach((s) => {
        if (s.needsReplacement && s.replacement) replacedCount += 1;
      });
    });

    const filterLabelMap = {
      all: 'All Staff',
      doctor: 'Doctors Only',
      optom: 'Optoms Only',
      mlop: 'MLOPs Only',
      admin_ot: 'Admin & OT Only',
      support: 'Support Staff Only',
    };

    let tableRowsHtml = '';
    resolved.resolvedCentres.forEach((centre) => {
      if (!matchesCentre(centre.id)) return;
      const visibleSlots = centre.slots.filter((slot) => matchesFilter(slot.staff));
      if (visibleSlots.length === 0) return;

      visibleSlots.forEach((slot, idx) => {
        const isFirst = idx === 0;
        const centreCell = isFirst
          ? `<td class="print-centre-cell" rowspan="${visibleSlots.length}">
               ${centre.name}<br/>
               <span style="font-weight:500;font-size:9px;color:#64748b;">${centre.activeHeadcount}/${centre.slots.length} Active</span>
             </td>`
          : '';

        let statusHtml = `<span class="badge badge-ok">Present</span>`;
        if (slot.isOnLeave) {
          const leaveLbl = getLeaveDurationInfo(dayState, slot.staff.id).label;
          if (slot.staff.role === 'Driver') {
            statusHtml = `<span class="badge badge-leave">On Leave (${escapeHtml(leaveLbl)})</span>`;
          } else {
            const repText = slot.replacement
              ? `Replaced by <strong>${slot.replacement.name}</strong> (${slot.replacementType === 'auto' ? 'Auto' : 'Manual'})`
              : `<strong style="color:#dc2626;">UNFILLED</strong>`;
            statusHtml = `<span class="badge badge-leave">On Leave (${escapeHtml(leaveLbl)})</span> &rarr; ${repText}`;
          }
        } else if (slot.isInCamp) {
          const repText = slot.replacement
            ? `Replaced by <strong>${slot.replacement.name}</strong> (${slot.replacementType === 'auto' ? 'Auto' : 'Manual'})`
            : `<strong style="color:#dc2626;">UNFILLED</strong>`;
          statusHtml = `<span class="badge badge-camp">In Camp</span> &rarr; ${repText}`;
        } else if (slot.isMovedCovering) {
          statusHtml = `<span class="badge badge-auto">Covering ${slot.coveringTarget}</span>`;
        }

        const nameDisplay =
          slot.isOnLeave || slot.isInCamp || slot.isMovedCovering
            ? `<span style="text-decoration:line-through;color:#64748b;">${slot.staff.name}</span>`
            : `<strong>${slot.staff.name}</strong>`;

        tableRowsHtml += `
          <tr class="${isFirst ? 'centre-group-start' : ''}">
            ${centreCell}
            <td>${nameDisplay}</td>
            <td style="text-align:center;"><span class="role-dot ${getRoleBadgeClass(slot.staff.role)}" title="${escapeHtml(slot.staff.role)}"></span></td>
            <td>${escapeHtml(slot.timing)}</td>
            <td>${statusHtml}</td>
          </tr>
        `;
      });
    });

    const campBoxText = dayState.camp.enabled
      ? `<strong>${escapeHtml(dayState.camp.name || 'Camp Active')}:</strong> ${campNames.length ? campNames.join(', ') : 'No staff selected'}`
      : 'No Camps Scheduled';

    const mlopAvailable = STAFF_ROSTER.filter(
      (s) =>
        s.category === 'mlop' &&
        !resolved.leaveSet.has(s.id) &&
        !resolved.campSet.has(s.id) &&
        !resolved.usedReplacements.has(s.id)
    ).map((s) => s.name);

    document.getElementById('printSheet').innerHTML = `
      <div class="print-sheet-header">
        <div class="print-sheet-brand">
          <img src="ZMEC Logo.png" alt="ZMEC Logo" class="print-sheet-logo" />
          <div>
            <h1>ZMEC Daily Roster &amp; Replacement (${filterLabelMap[activeFilter]})</h1>
            <div class="print-sheet-date">${formatDisplayDate(currentDate)}</div>
          </div>
        </div>
        <div class="print-sheet-meta">
          Printed: ${new Date().toLocaleString()}
        </div>
      </div>

      <div class="print-kpi-bar">
        <div class="print-kpi-item">
          <span>Present</span>
          <strong>${presentCount} / ${STAFF_ROSTER.length} Staff</strong>
        </div>
        <div class="print-kpi-item">
          <span>On Leave</span>
          <strong>${leaveNames.length ? leaveNames.join(', ') : 'None'}</strong>
        </div>
        <div class="print-kpi-item">
          <span>Replacements</span>
          <strong>${replacedCount} Covered</strong>
        </div>
        <div class="print-kpi-item">
          <span>Camp Duty</span>
          <strong>${dayState.camp.enabled ? (dayState.camp.name || 'Active') + ` (${campNames.length})` : 'No Camps'}</strong>
        </div>
      </div>

      <table class="print-table">
        <thead>
          <tr>
            <th>Centre</th>
            <th>Staff</th>
            <th>Role</th>
            <th>Timing</th>
            <th>Status / Replacement</th>
          </tr>
        </thead>
        <tbody>
          ${tableRowsHtml}
        </tbody>
      </table>

      <div class="print-bottom-grid">
        <div class="print-box">
          <h3>Camps</h3>
          <p>${campBoxText}</p>
        </div>
        <div class="print-box">
          <h3>Available MLOPs (Standby)</h3>
          <p>${mlopAvailable.length ? mlopAvailable.join(', ') : 'All MLOPs assigned / on leave'}</p>
        </div>
      </div>

      <div class="designation-legend" style="margin-top:8px;padding:5px 8px;border:1px solid #cbd5e1;border-radius:6px;background:#f8fafc;">
        <span class="legend-title">Legend:</span>
        <span class="legend-item"><span class="role-dot badge-doctor"></span> Doctor</span>
        <span class="legend-item"><span class="role-dot badge-sr"></span> Senior Optom</span>
        <span class="legend-item"><span class="role-dot badge-jr"></span> Jr Optom</span>
        <span class="legend-item"><span class="role-dot badge-mlop"></span> MLOP</span>
        <span class="legend-item"><span class="role-dot badge-head"></span> Centre Head</span>
        <span class="legend-item"><span class="role-dot badge-ot"></span> OT</span>
        <span class="legend-item"><span class="role-dot badge-admin"></span> Admin / OPD / Cashier / Counsellor</span>
        <span class="legend-item"><span class="role-dot badge-support"></span> Support / Security / Driver</span>
      </div>
    `;
  }

  // Actions
  function toggleLeave(staffId) {
    if (!requireEditMode()) return;
    const dayState = getDayState();
    const staff = getStaffById(staffId);
    const idx = dayState.leaves.indexOf(staffId);
    if (idx === -1) {
      dayState.leaves.push(staffId);
      logActivity(currentDate, `${staff?.name || staffId} marked On Leave`);
    } else {
      dayState.leaves.splice(idx, 1);
      logActivity(currentDate, `${staff?.name || staffId} marked Present`);
    }
    saveDaysState();
    renderAll();
  }

  function setCampEnabled(enabled) {
    if (!requireEditMode()) return;
    const dayState = getDayState();
    dayState.camp.enabled = enabled;
    logActivity(currentDate, enabled ? 'Camp Activated' : 'Set to No Camps');
    saveDaysState();
    renderAll();
  }

  async function downloadPNG() {
    if (typeof window.html2canvas !== 'function') {
      showToast('Image export library is still loading. Try Print / PDF.');
      return;
    }
    const printSheet = document.getElementById('printSheet');
    if (!printSheet) return;
    showToast('Generating schedule image...');
    printSheet.classList.add('png-capture');
    try {
      const canvas = await window.html2canvas(printSheet, {
        scale: 2,
        backgroundColor: '#ffffff',
        useCORS: true,
      });
      const url = canvas.toDataURL('image/png');
      const a = document.createElement('a');
      a.href = url;
      a.download = `ZMEC_Schedule_${currentDate}.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      showToast(`Saved ZMEC_Schedule_${currentDate}.png`);
    } catch (err) {
      console.error('PNG export error:', err);
      showToast('Could not generate PNG (try Print / PDF).');
    } finally {
      printSheet.classList.remove('png-capture');
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // Exports
  function downloadCSV() {
    const dayState = getDayState();
    const resolved = computeResolvedSchedule(dayState);
    const rows = [
      ['Date', 'Centre / Duty', 'Default Staff', 'Role', 'Timing', 'Status', 'Replacement', 'Replacement Type'],
    ];

    resolved.resolvedCentres.forEach((centre) => {
      if (!matchesCentre(centre.id)) return;
      centre.slots.forEach((slot) => {
        if (!matchesFilter(slot.staff)) return;
        const status = slot.isOnLeave
          ? `On Leave (${getLeaveDurationInfo(dayState, slot.staff.id).label})`
          : slot.isInCamp
            ? 'In Camp'
            : slot.isMovedCovering
              ? `Covering ${slot.coveringTarget}`
              : 'Present';
        const repName = slot.needsReplacement
          ? slot.replacement
            ? `${slot.replacement.name} (${slot.replacement.role})`
            : 'UNFILLED'
          : '-';
        const repType =
          slot.replacementType === 'auto'
            ? 'Auto'
            : slot.replacementType === 'manual'
              ? 'Manual'
              : slot.replacementType === 'unfilled'
                ? 'Unfilled'
                : '-';

        rows.push([
          currentDate,
          centre.name,
          slot.staff.name,
          slot.staff.role,
          slot.timing,
          status,
          repName,
          repType,
        ]);
      });
    });

    if (dayState.camp.enabled) {
      const campStaff = resolved.campMembers
        .map((id) => getStaffById(id))
        .filter(Boolean);
      if (campStaff.length === 0) {
        rows.push([currentDate, `Camp (${dayState.camp.name || 'Active'})`, 'None selected', '-', '-', 'Camp', '-', '-']);
      } else {
        campStaff.forEach((s) => {
          rows.push([currentDate, `Camp (${dayState.camp.name || 'Active'})`, s.name, s.role, 'Camp Duty', 'Camp', '-', '-']);
        });
      }
    } else {
      rows.push([currentDate, 'Camp', 'No Camps', '-', '-', 'None', '-', '-']);
    }

    const csvContent =
      '\uFEFF' +
      rows
        .map((r) => r.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
        .join('\r\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ZMEC_Schedule_${currentDate}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast(`Downloaded ZMEC_Schedule_${currentDate}.csv`);
  }

  function copySummaryText() {
    const dayState = getDayState();
    const resolved = computeResolvedSchedule(dayState);

    const lines = [`*ZMEC Daily Schedule — ${formatDisplayDate(currentDate)}*`, ''];

    resolved.resolvedCentres.forEach((centre) => {
      if (!matchesCentre(centre.id)) return;
      const visibleSlots = centre.slots.filter((slot) => matchesFilter(slot.staff));
      if (visibleSlots.length === 0) return;

      lines.push(`*${centre.name}*`);
      BRANCH_SECTIONS.forEach((sectionName) => {
        const sectionSlots = visibleSlots.filter(
          (slot) => getBranchSection(slot.staff.role) === sectionName
        );
        if (sectionSlots.length === 0) return;

        lines.push(`_${sectionName}:_`);
        sectionSlots.forEach((slot) => {
          if (slot.isMovedCovering) {
            lines.push(`  • ${slot.staff.name} (Covering ${slot.coveringTarget}) — ${slot.timing}`);
          } else if (slot.isOnLeave && slot.staff.role === 'Driver') {
            lines.push(`  • ${slot.staff.name} (On Leave - ${getLeaveDurationInfo(dayState, slot.staff.id).label}) — ${slot.timing}`);
          } else if (!slot.needsReplacement) {
            lines.push(`  • ${slot.staff.name} — ${slot.timing}`);
          } else {
            const reason = slot.isOnLeave
              ? `On Leave - ${getLeaveDurationInfo(dayState, slot.staff.id).label}`
              : 'In Camp';
            const rep = slot.replacement
              ? `Replaced by ${slot.replacement.name} [${slot.replacementType.toUpperCase()}]`
              : 'UNFILLED';
            lines.push(`  • ${slot.staff.name} (${reason}) -> ${rep} — ${slot.timing}`);
          }
        });
      });
      lines.push('');
    });

    if (dayState.camp.enabled) {
      const names = resolved.campMembers.map((id) => getStaffById(id)?.name).filter(Boolean);
      lines.push(`*Camp (${dayState.camp.name || 'Active'}):* ${names.join(', ') || 'No staff selected'}`);
    } else {
      lines.push('*Camp:* No Camps');
    }

    const text = lines.join('\n');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast('Schedule summary copied to clipboard!'),
        () => showToast('Could not copy automatically.')
      );
    } else {
      showToast('Clipboard not available in this browser.');
    }
  }

  // Modal: Leaves & Permissions Report (Daily / Weekly / Custom)
  let leavesRangeMode = 'daily';

  function getWeekRangeISO(centerISO) {
    const [y, m, d] = centerISO.split('-').map(Number);
    const dt = new Date(y, m - 1, d);
    const dayOfWeek = dt.getDay(); // 0=Sun, 1=Mon..6=Sat
    const diffToMon = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
    const mon = new Date(dt);
    mon.setDate(dt.getDate() + diffToMon);
    const sun = new Date(mon);
    sun.setDate(mon.getDate() + 6);
    const toISO = (x) =>
      `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`;
    return { from: toISO(mon), to: toISO(sun) };
  }

  function getDatesInRange(fromISO, toISO) {
    if (!fromISO || !toISO || fromISO > toISO) return [];
    const list = [];
    let cur = fromISO;
    let guard = 0;
    while (cur <= toISO && guard < 120) {
      list.push(cur);
      cur = shiftDateISO(cur, 1);
      guard += 1;
    }
    return list;
  }

  function getMonthRangeISO(centerISO) {
    const [y, m] = centerISO.split('-').map(Number);
    const lastDay = new Date(y, m, 0).getDate();
    const mm = String(m).padStart(2, '0');
    return {
      from: `${y}-${mm}-01`,
      to: `${y}-${mm}-${String(lastDay).padStart(2, '0')}`,
      monthLabel: new Date(y, m - 1, 1).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' }),
    };
  }

  function collectLeavesForRange(fromISO, toISO) {
    const dates = getDatesInRange(fromISO, toISO);
    const selectedCentre = leavesCentreFilter.value || 'all';
    const selectedRole = leavesRoleFilter.value || 'all';
    const entries = [];
    dates.forEach((dStr) => {
      const state = allDaysState[dStr];
      if (!state || !Array.isArray(state.leaves) || state.leaves.length === 0) return;
      const resolved = computeResolvedSchedule(state);

      // Map each staffId on leave to their centre(s) & replacement(s)
      const seenStaff = new Set();
      resolved.resolvedCentres.forEach((centre) => {
        if (selectedCentre !== 'all' && centre.id !== selectedCentre) return;
        centre.slots.forEach((slot) => {
          if (!slot.isOnLeave) return;
          if (selectedRole !== 'all' && slot.staff?.category !== selectedRole) return;
          seenStaff.add(slot.staff.id);
          const leaveInfo = getLeaveDurationInfo(state, slot.staff.id);
          const isPermission = leaveInfo.mode === 'Custom';
          const repName =
            slot.staff.role === 'Driver'
              ? 'No Replacement'
              : slot.replacement
                ? `${slot.replacement.name} [${slot.replacementType.toUpperCase()}]`
                : 'UNFILLED';

          entries.push({
            date: dStr,
            centre: centre.name,
            name: slot.staff.name,
            role: slot.staff.role,
            type: isPermission ? 'Permission' : 'Leave',
            duration: leaveInfo.label,
            replacement: repName,
          });
        });
      });

      // Also catch anyone marked on leave in Staff Availability who might not be in a centre slot
      if (selectedCentre === 'all') {
        state.leaves.forEach((staffId) => {
          if (seenStaff.has(staffId)) return;
          const staff = getStaffById(staffId);
          if (!staff) return;
          if (selectedRole !== 'all' && staff.category !== selectedRole) return;
          const leaveInfo = getLeaveDurationInfo(state, staffId);
          entries.push({
            date: dStr,
            centre: 'Standby / Pool',
            name: staff.name,
            role: staff.role,
            type: leaveInfo.mode === 'Custom' ? 'Permission' : 'Leave',
            duration: leaveInfo.label,
            replacement: '-',
          });
        });
      }
    });
    return entries;
  }

  function getActiveLeavesRange() {
    const centreOpt = leavesCentreFilter.options[leavesCentreFilter.selectedIndex]?.text || 'All Centres';
    const roleOpt = leavesRoleFilter.options[leavesRoleFilter.selectedIndex]?.text || 'All Staff';
    const filterSuffix = ` | ${centreOpt} · ${roleOpt}`;

    if (leavesRangeMode === 'daily') {
      return { from: currentDate, to: currentDate, label: `Daily (${formatDisplayDate(currentDate)})${filterSuffix}` };
    }
    if (leavesRangeMode === 'weekly') {
      const wk = getWeekRangeISO(currentDate);
      return { from: wk.from, to: wk.to, label: `Weekly (${wk.from} to ${wk.to})${filterSuffix}` };
    }
    if (leavesRangeMode === 'monthly') {
      const mo = getMonthRangeISO(currentDate);
      return { from: mo.from, to: mo.to, label: `Monthly (${mo.monthLabel})${filterSuffix}` };
    }
    const from = leavesFromDate.value || currentDate;
    const to = leavesToDate.value || from;
    return { from, to, label: `Custom (${from} to ${to})${filterSuffix}` };
  }

  function updateLeavesPreview() {
    const range = getActiveLeavesRange();
    const entries = collectLeavesForRange(range.from, range.to);

    const lines = [`*ZMEC Leaves & Permissions — ${range.label}*`, ''];

    if (entries.length === 0) {
      lines.push('No leaves or permissions recorded for this period.');
    } else {
      let currentGroupDate = null;
      let fullLeaves = 0;
      let permissions = 0;

      entries.forEach((e) => {
        if (e.date !== currentGroupDate) {
          if (currentGroupDate !== null) lines.push('');
          currentGroupDate = e.date;
          lines.push(`*${formatDisplayDate(e.date)}*`);
        }
        if (e.type === 'Permission') permissions += 1;
        else fullLeaves += 1;

        const repPart = e.replacement && e.replacement !== '-' ? ` → ${e.replacement}` : '';
        lines.push(`  • ${e.name} (${e.centre}) — ${e.type}: ${e.duration}${repPart}`);
      });

      lines.push('');
      lines.push(`*Total:* ${fullLeaves} Full Day Leave(s), ${permissions} Permission(s)`);
    }

    leavesReportPreview.value = lines.join('\n');
  }

  function openLeavesModal() {
    if (currentUser) {
      if (currentUser.scopeCentre !== 'all') {
        leavesCentreFilter.value = currentUser.scopeCentre;
        leavesCentreFilter.disabled = true;
      } else {
        leavesCentreFilter.disabled = false;
      }
      if (currentUser.scopeCategory !== 'all') {
        leavesRoleFilter.value = currentUser.scopeCategory;
        leavesRoleFilter.disabled = true;
      } else {
        leavesRoleFilter.disabled = false;
      }
    }
    const wk = getWeekRangeISO(currentDate);
    if (!leavesFromDate.value) leavesFromDate.value = wk.from;
    if (!leavesToDate.value) leavesToDate.value = wk.to;
    leavesCustomDates.classList.toggle('hidden', leavesRangeMode !== 'custom');
    updateLeavesPreview();
    leavesModal.classList.remove('hidden');
  }

  function closeLeavesModal() {
    leavesModal.classList.add('hidden');
  }

  function downloadLeavesCSV() {
    const range = getActiveLeavesRange();
    const entries = collectLeavesForRange(range.from, range.to);
    const rows = [['Date', 'Centre', 'Staff Name', 'Role', 'Type', 'Duration', 'Replacement']];
    entries.forEach((e) => {
      rows.push([e.date, e.centre, e.name, e.role, e.type, e.duration, e.replacement]);
    });
    const csvContent =
      '\uFEFF' +
      rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\r\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ZMEC_Leaves_${range.from}_to_${range.to}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast(`Downloaded ZMEC_Leaves_${range.from}_to_${range.to}.csv`);
  }

  // Modal: Planned Leave Calendar
  let plannedCalYear = Number(currentDate.split('-')[0]);
  let plannedCalMonth = Number(currentDate.split('-')[1]) - 1; // 0-indexed

  function populatePlannedControls() {
    const dayCentres = getCentresForDay(getDayState());
    const allowedIds = new Set();
    if (currentUser && currentUser.scopeCentre !== 'all') {
      const cObj = dayCentres.find((c) => c.id === currentUser.scopeCentre);
      if (cObj) cObj.slots.forEach((sl) => allowedIds.add(sl.staffId));
    }

    const groups = [
      { label: 'Doctors', cat: 'doctor' },
      { label: 'Optoms', cat: 'optom' },
      { label: 'MLOPs', cat: 'mlop' },
      { label: 'Admin, Centre Heads & OT', cat: 'admin_ot' },
      { label: 'Support Staff, Security & Driver', cat: 'support' },
    ];
    let html = '';
    groups.forEach((g) => {
      if (currentUser && currentUser.scopeCategory !== 'all' && g.cat !== currentUser.scopeCategory) return;
      const list = STAFF_ROSTER.filter(
        (s) => s.category === g.cat && (allowedIds.size === 0 || allowedIds.has(s.id))
      );
      if (list.length === 0) return;
      html += `<optgroup label="${g.label}">`;
      list.forEach((s) => {
        html += `<option value="${s.id}">${s.name} (${s.role})</option>`;
      });
      html += `</optgroup>`;
    });
    plannedStaffSelect.innerHTML = html;

    if (plannedFromTime.options.length === 0) {
      plannedFromTime.innerHTML = buildTimeSelectOptions('10:00 AM');
      plannedToTime.innerHTML = buildTimeSelectOptions('11:00 AM');
    }
  }

  function togglePlannedLeaveForDate(dateStr, staffId) {
    const state = getDayState(dateStr);
    const idx = state.leaves.indexOf(staffId);
    if (idx === -1) {
      state.leaves.push(staffId);
      if (plannedLeaveMode.value === 'Custom') {
        state.leaveDurations[staffId] = {
          mode: 'Custom',
          from: plannedFromTime.value || '10:00 AM',
          to: plannedToTime.value || '11:00 AM',
        };
      } else {
        state.leaveDurations[staffId] = { mode: 'Full Day', from: '10:00 AM', to: '11:00 AM' };
      }
      showToast(`Marked ${getStaffById(staffId)?.name} on leave for ${dateStr}`);
    } else {
      state.leaves.splice(idx, 1);
      delete state.leaveDurations[staffId];
      showToast(`Removed leave for ${getStaffById(staffId)?.name} on ${dateStr}`);
    }
    saveDaysState(dateStr);
    renderAll();
    renderPlannedCalendar();
  }

  function renderPlannedCalendar() {
    const staffId = plannedStaffSelect.value;
    const todayISO = getTodayISO();

    const firstDay = new Date(plannedCalYear, plannedCalMonth, 1);
    const daysInMonth = new Date(plannedCalYear, plannedCalMonth + 1, 0).getDate();
    const startWeekday = firstDay.getDay(); // 0=Sun..6=Sat
    const leadingBlanks = startWeekday === 0 ? 6 : startWeekday - 1; // Monday-first

    calMonthLabel.textContent = firstDay.toLocaleDateString('en-IN', {
      month: 'long',
      year: 'numeric',
    });

    plannedCalendarGrid.innerHTML = '';

    for (let i = 0; i < leadingBlanks; i += 1) {
      const blank = document.createElement('div');
      blank.className = 'cal-day cal-empty';
      plannedCalendarGrid.appendChild(blank);
    }

    const mm = String(plannedCalMonth + 1).padStart(2, '0');
    for (let day = 1; day <= daysInMonth; day += 1) {
      const dd = String(day).padStart(2, '0');
      const dateStr = `${plannedCalYear}-${mm}-${dd}`;
      const state = allDaysState[dateStr];
      const leaves = state?.leaves || [];
      const isSelectedStaffOnLeave = leaves.includes(staffId);
      const otherCount = leaves.filter((id) => id !== staffId).length;
      const otherNames = leaves
        .filter((id) => id !== staffId)
        .map((id) => getStaffById(id)?.name)
        .filter(Boolean);

      const cell = document.createElement('button');
      cell.type = 'button';
      cell.className = 'cal-day';
      if (dateStr === todayISO) cell.classList.add('cal-today');
      if (isSelectedStaffOnLeave) cell.classList.add('cal-selected-leave');
      if (otherNames.length > 0) {
        cell.title = `Also on leave: ${otherNames.join(', ')}`;
      }

      let tagHtml = '';
      if (isSelectedStaffOnLeave) {
        const info = getLeaveDurationInfo(state, staffId);
        tagHtml = `<span class="cal-day-tag">${escapeHtml(info.label)}</span>`;
      }

      const othersHtml =
        otherCount > 0 ? `<span class="cal-day-others">+${otherCount} other(s)</span>` : '';

      cell.innerHTML = `
        <span class="cal-day-num">${day}</span>
        ${tagHtml}
        ${othersHtml}
      `;

      cell.addEventListener('click', () => togglePlannedLeaveForDate(dateStr, staffId));
      plannedCalendarGrid.appendChild(cell);
    }

    // List all planned leave dates for selected person (sorted)
    const personDates = Object.keys(allDaysState)
      .filter((d) => allDaysState[d]?.leaves?.includes(staffId))
      .sort();

    if (personDates.length === 0) {
      plannedPersonList.innerHTML = '<span class="section-hint">No planned leaves marked yet. Click any date above to add.</span>';
    } else {
      plannedPersonList.innerHTML = personDates
        .map((d) => {
          const info = getLeaveDurationInfo(allDaysState[d], staffId);
          return `<span class="planned-date-chip">${d} (${escapeHtml(info.label)}) <button type="button" data-date="${d}" title="Remove">&times;</button></span>`;
        })
        .join('');

      plannedPersonList.querySelectorAll('button[data-date]').forEach((btn) => {
        btn.addEventListener('click', () => togglePlannedLeaveForDate(btn.dataset.date, staffId));
      });
    }
  }

  function openPlannedLeaveModal(preselectStaffId = null) {
    if (!requireEditMode()) return;
    populatePlannedControls();
    if (preselectStaffId && getStaffById(preselectStaffId)) {
      plannedStaffSelect.value = preselectStaffId;
    }
    if (!plannedBlockFrom.value) plannedBlockFrom.value = currentDate;
    if (!plannedBlockTo.value) plannedBlockTo.value = currentDate;
    const [y, m] = currentDate.split('-').map(Number);
    plannedCalYear = y;
    plannedCalMonth = m - 1;
    renderPlannedCalendar();
    plannedLeaveModal.classList.remove('hidden');
  }

  function closePlannedLeaveModal() {
    plannedLeaveModal.classList.add('hidden');
  }

  // Modal: Edit Timings, Staff & PIN
  let activeRosterTab = 'timings'; // 'timings' | 'staff' | 'pin'

  const ALL_ROLES = [
    'Doctor', 'Senior Optom', 'Jr Optom', 'MLOP', 'MLOP & Centre Head',
    'Centre Head', 'Counsellor', 'OPD Coordinator', 'Cashier',
    'Accounts Head', 'Account', 'Pharmacist', 'OT Head', 'OT',
    'Support Staff', 'Security', 'Driver',
  ];

  function renderRosterModalTab() {
    modalBody.innerHTML = '';
    rosterModalTabs.querySelectorAll('.filter-tab').forEach((t) => {
      t.classList.toggle('active', t.dataset.tab === activeRosterTab);
    });
    saveTimingsBtn.style.display = activeRosterTab === 'timings' ? '' : 'none';
    restoreDefaultsBtn.style.display = activeRosterTab === 'timings' ? '' : 'none';

    if (activeRosterTab === 'timings') {
      const dayCentres = getCentresForDay(getDayState());
      dayCentres.forEach((centre) => {
        if (!matchesCentre(centre.id)) return;
        const visibleSlots = centre.slots.filter((sl) => {
          const st = getStaffById(sl.staffId);
          return st && matchesFilter(st);
        });
        if (visibleSlots.length === 0) return;

        const group = document.createElement('div');
        group.className = 'timing-edit-group';
        group.innerHTML = `<h3>${centre.name}</h3>`;

        visibleSlots.forEach((slot) => {
          const staff = getStaffById(slot.staffId);
          const row = document.createElement('div');
          row.className = 'timing-edit-row';
          row.innerHTML = `
            <label for="timing_${slot.slotId}"><strong>${staff.name}</strong> <span class="badge ${getRoleBadgeClass(staff.role)}">${staff.role}</span></label>
            <input
              type="text"
              id="timing_${slot.slotId}"
              class="text-input timing-input"
              data-slot-id="${slot.slotId}"
              value="${escapeHtml(getSlotTiming(slot))}"
              placeholder="e.g. 9:00 AM - 5:00 PM"
            />
          `;
          group.appendChild(row);
        });

        modalBody.appendChild(group);
      });
      return;
    }

    if (activeRosterTab === 'staff') {
      const roleOpts = ALL_ROLES.map((r) => `<option value="${r}">${r}</option>`).join('');
      const centreOpts =
        BASE_CENTRES.map((c) => `<option value="${c.id}">${c.name}</option>`).join('') +
        `<option value="standby">Standby Pool (No fixed centre)</option>`;

      const addBox = document.createElement('div');
      addBox.className = 'staff-manager-form';
      addBox.innerHTML = `
        <div>
          <label for="newStaffName">Staff Name</label>
          <input type="text" id="newStaffName" class="text-input" placeholder="e.g. Dr. Ananya" />
        </div>
        <div>
          <label for="newStaffRole">Role</label>
          <select id="newStaffRole" class="select-input">${roleOpts}</select>
        </div>
        <div>
          <label for="newStaffCentre">Home Centre</label>
          <select id="newStaffCentre" class="select-input">${centreOpts}</select>
        </div>
        <div>
          <label for="newStaffTiming">Shift Timing</label>
          <input type="text" id="newStaffTiming" class="text-input" value="9:00 AM - 5:00 PM" />
        </div>
        <button type="button" id="addStaffSubmitBtn" class="btn btn-primary">+ Add</button>
      `;
      modalBody.appendChild(addBox);

      const listEl = document.createElement('div');
      listEl.className = 'staff-manager-list';
      STAFF_ROSTER.forEach((s) => {
        const currentCentre = BASE_CENTRES.find((c) => c.slots.some((sl) => sl.staffId === s.id));
        const curCentreId = currentCentre ? currentCentre.id : 'standby';
        const row = document.createElement('div');
        row.className = 'staff-manager-row';
        row.innerHTML = `
          <div>
            <strong>${escapeHtml(s.name)}</strong>
            <span class="badge ${getRoleBadgeClass(s.role)}">${escapeHtml(s.role)}</span>
          </div>
          <select class="select-input transfer-centre-select" data-staff-id="${s.id}" aria-label="Centre for ${escapeHtml(s.name)}">
            ${BASE_CENTRES.map((c) => `<option value="${c.id}" ${c.id === curCentreId ? 'selected' : ''}>${c.name}</option>`).join('')}
            <option value="standby" ${curCentreId === 'standby' ? 'selected' : ''}>Standby Pool</option>
          </select>
          <span class="section-hint">${escapeHtml(s.category)}</span>
          <button type="button" class="btn btn-danger-ghost btn-sm remove-staff-btn" data-staff-id="${s.id}">Remove</button>
        `;
        listEl.appendChild(row);
      });
      modalBody.appendChild(listEl);

      document.getElementById('addStaffSubmitBtn').addEventListener('click', () => {
        const name = document.getElementById('newStaffName').value.trim();
        const role = document.getElementById('newStaffRole').value;
        const centreId = document.getElementById('newStaffCentre').value;
        const timing = document.getElementById('newStaffTiming').value.trim() || 'Timing TBD';
        if (!name) {
          showToast('Please enter a staff name');
          return;
        }
        const id = `${name.toLowerCase().replace(/[^a-z0-9]+/g, '_')}_${Date.now().toString(36)}`;
        STAFF_ROSTER.push({ id, name, role, category: getCategoryForRole(role) });
        if (centreId !== 'standby') {
          const tgt = BASE_CENTRES.find((c) => c.id === centreId);
          if (tgt) tgt.slots.push({ slotId: `${centreId}_${id}`, staffId: id, timing });
        }
        saveCustomRoster();
        renderAll();
        renderRosterModalTab();
        showToast(`Added ${name} (${role})`);
      });

      listEl.querySelectorAll('.transfer-centre-select').forEach((sel) => {
        sel.addEventListener('change', (e) => {
          const staffId = sel.dataset.staffId;
          const newCentreId = e.target.value;
          let preservedTiming = '9:00 AM - 5:00 PM';
          BASE_CENTRES.forEach((c) => {
            const idx = c.slots.findIndex((sl) => sl.staffId === staffId);
            if (idx !== -1) {
              preservedTiming = c.slots[idx].timing;
              c.slots.splice(idx, 1);
            }
          });
          if (newCentreId !== 'standby') {
            const tgt = BASE_CENTRES.find((c) => c.id === newCentreId);
            if (tgt) tgt.slots.push({ slotId: `${newCentreId}_${staffId}`, staffId, timing: preservedTiming });
          }
          saveCustomRoster();
          renderAll();
          showToast(`Transferred ${getStaffById(staffId)?.name} to ${newCentreId === 'standby' ? 'Standby Pool' : newCentreId.toUpperCase()}`);
        });
      });

      listEl.querySelectorAll('.remove-staff-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const staffId = btn.dataset.staffId;
          const staff = getStaffById(staffId);
          STAFF_ROSTER = STAFF_ROSTER.filter((s) => s.id !== staffId);
          BASE_CENTRES.forEach((c) => {
            c.slots = c.slots.filter((sl) => sl.staffId !== staffId);
          });
          saveCustomRoster();
          renderAll();
          renderRosterModalTab();
          showToast(`Removed ${staff?.name || staffId}`);
        });
      });
      return;
    }

    if (activeRosterTab === 'pin') {
      const editableAccounts = currentUser?.isAdmin
        ? managerAccounts
        : managerAccounts.filter((a) => a.id === currentUser?.id);

      const rowsHtml = editableAccounts
        .map(
          (acc) => `
          <div class="timing-edit-row">
            <label for="pin_${acc.id}"><strong>${escapeHtml(acc.name)}</strong> <span class="badge badge-neutral">${escapeHtml(acc.label)}</span></label>
            <input type="text" id="pin_${acc.id}" class="text-input manager-pin-input" data-account-id="${acc.id}" value="${escapeHtml(acc.pin)}" maxlength="8" placeholder="4+ digit PIN" />
          </div>`
        )
        .join('');

      modalBody.innerHTML = `
        <div class="timing-edit-group">
          <h3>${currentUser?.isAdmin ? 'Manage All User PINs' : 'Change Your PIN'}</h3>
          <p class="section-hint" style="margin-bottom:10px;">
            Default PIN for all accounts is <strong>1234</strong>. Update below and click Save PINs.
          </p>
          ${rowsHtml}
          <div style="margin-top:12px;">
            <button type="button" id="updatePinSaveBtn" class="btn btn-primary btn-sm">Save PINs</button>
          </div>
        </div>
      `;
      document.getElementById('updatePinSaveBtn').addEventListener('click', () => {
        let valid = true;
        modalBody.querySelectorAll('.manager-pin-input').forEach((inp) => {
          const val = inp.value.trim();
          if (val.length < 4) valid = false;
        });
        if (!valid) {
          showToast('Every PIN must be at least 4 characters');
          return;
        }
        modalBody.querySelectorAll('.manager-pin-input').forEach((inp) => {
          const acc = managerAccounts.find((a) => a.id === inp.dataset.accountId);
          if (acc) acc.pin = inp.value.trim();
        });
        saveManagerAccounts();
        showToast('Manager PINs updated and synced!');
      });
    }
  }

  function openTimingsModal() {
    if (!requireEditMode()) return;
    activeRosterTab = 'timings';
    renderRosterModalTab();
    timingsModal.classList.remove('hidden');
  }

  function closeTimingsModal() {
    timingsModal.classList.add('hidden');
  }

  // Event Listeners
  dateInput.addEventListener('change', (e) => {
    if (e.target.value) {
      currentDate = e.target.value;
      renderAll();
    }
  });

  prevDayBtn.addEventListener('click', () => {
    currentDate = shiftDateISO(currentDate, -1);
    renderAll();
  });

  nextDayBtn.addEventListener('click', () => {
    currentDate = shiftDateISO(currentDate, 1);
    renderAll();
  });

  todayBtn.addEventListener('click', () => {
    currentDate = getTodayISO();
    renderAll();
  });

  centreFilterBar.querySelectorAll('.filter-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      activeCentreFilter = tab.dataset.centre;
      centreFilterBar.querySelectorAll('.filter-tab').forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      renderAll();
    });
  });

  roleFilterBar.querySelectorAll('.filter-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      activeFilter = tab.dataset.filter;
      roleFilterBar.querySelectorAll('.filter-tab').forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      renderAll();
    });
  });

  staffSearchInput.addEventListener('input', (e) => {
    staffSearchQuery = e.target.value;
    const dayState = getDayState();
    renderStaffPool(dayState, computeResolvedSchedule(dayState));
  });

  campToggle.addEventListener('change', (e) => setCampEnabled(e.target.checked));
  noCampBtn.addEventListener('click', () => setCampEnabled(false));
  activeCampBtn.addEventListener('click', () => setCampEnabled(true));

  resetDayBtn.addEventListener('click', () => {
    delete allDaysState[currentDate];
    localStorage.setItem(STORAGE_KEY_DAYS, JSON.stringify(allDaysState));
    deleteFromCloud(currentDate);
    renderAll();
    showToast('Reset current day to default schedule');
  });

  downloadCsvBtn.addEventListener('click', downloadCSV);
  downloadPngBtn.addEventListener('click', downloadPNG);
  printPdfBtn.addEventListener('click', () => window.print());

  userProfileBtn.addEventListener('click', () => {
    currentUser = null;
    sessionStorage.removeItem(SESSION_USER_KEY);
    activeCentreFilter = 'all';
    activeFilter = 'all';
    authPinInput.value = '';
    authErrorMsg.classList.add('hidden');
    applyAuthAndScopeUI();
  });

  authForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const userId = authUserSelect.value;
    const pin = authPinInput.value.trim();
    const account = managerAccounts.find((a) => a.id === userId);
    if (!account || account.pin !== pin) {
      authErrorMsg.textContent = 'Incorrect PIN. Please try again.';
      authErrorMsg.classList.remove('hidden');
      return;
    }
    authErrorMsg.classList.add('hidden');
    currentUser = account;
    activeCentreFilter = account.scopeCentre !== 'all' ? account.scopeCentre : 'all';
    activeFilter = account.scopeCategory !== 'all' ? account.scopeCategory : 'all';
    sessionStorage.setItem(SESSION_USER_KEY, account.id);
    authPinInput.value = '';
    applyAuthAndScopeUI();
    renderAll();
    showToast(`Signed in as ${account.name} (${account.label})`);
  });

  if (guestLoginBtn) {
    guestLoginBtn.addEventListener('click', () => {
      authErrorMsg.classList.add('hidden');
      currentUser = { ...GUEST_ACCOUNT };
      activeCentreFilter = 'all';
      activeFilter = 'all';
      sessionStorage.setItem(SESSION_USER_KEY, 'guest');
      applyAuthAndScopeUI();
      renderAll();
      showToast('Signed in as Guest (View Only)');
    });
  }

  rosterModalTabs.querySelectorAll('.filter-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      activeRosterTab = tab.dataset.tab;
      renderRosterModalTab();
    });
  });
  copySummaryBtn.addEventListener('click', copySummaryText);
  copyLeavesBtn.addEventListener('click', openLeavesModal);
  closeLeavesModalBtn.addEventListener('click', closeLeavesModal);
  leavesModal.addEventListener('click', (e) => {
    if (e.target === leavesModal) closeLeavesModal();
  });

  leavesRangeTabs.querySelectorAll('.filter-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      leavesRangeMode = tab.dataset.range;
      leavesRangeTabs.querySelectorAll('.filter-tab').forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      leavesCustomDates.classList.toggle('hidden', leavesRangeMode !== 'custom');
      updateLeavesPreview();
    });
  });

  leavesFromDate.addEventListener('change', updateLeavesPreview);
  leavesToDate.addEventListener('change', updateLeavesPreview);
  leavesCentreFilter.addEventListener('change', updateLeavesPreview);
  leavesRoleFilter.addEventListener('change', updateLeavesPreview);

  copyLeavesConfirmBtn.addEventListener('click', () => {
    const text = leavesReportPreview.value;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast('Leaves & Permissions report copied!'),
        () => showToast('Could not copy automatically.')
      );
    }
  });

  downloadLeavesCsvBtn.addEventListener('click', downloadLeavesCSV);

  plannedLeaveBtn.addEventListener('click', () => openPlannedLeaveModal());
  closePlannedLeaveBtn.addEventListener('click', closePlannedLeaveModal);

  viewSwitcher.querySelectorAll('.view-tab').forEach((tab) => {
    tab.addEventListener('click', () => setMainView(tab.dataset.view));
  });

  mainCalPrevBtn.addEventListener('click', () => {
    mainCalMonth -= 1;
    if (mainCalMonth < 0) {
      mainCalMonth = 11;
      mainCalYear -= 1;
    }
    renderMainCalendar();
  });

  mainCalNextBtn.addEventListener('click', () => {
    mainCalMonth += 1;
    if (mainCalMonth > 11) {
      mainCalMonth = 0;
      mainCalYear += 1;
    }
    renderMainCalendar();
  });

  plannedBlockRangeBtn.addEventListener('click', () => {
    const staffId = plannedStaffSelect.value;
    const from = plannedBlockFrom.value;
    const to = plannedBlockTo.value;
    if (!from || !to || from > to) {
      showToast('Please select a valid From and To date range');
      return;
    }
    const dates = getDatesInRange(from, to);
    dates.forEach((dateStr) => {
      const state = getDayState(dateStr);
      if (!state.leaves.includes(staffId)) {
        state.leaves.push(staffId);
      }
      if (plannedLeaveMode.value === 'Custom') {
        state.leaveDurations[staffId] = {
          mode: 'Custom',
          from: plannedFromTime.value || '10:00 AM',
          to: plannedToTime.value || '11:00 AM',
        };
      } else {
        state.leaveDurations[staffId] = { mode: 'Full Day', from: '10:00 AM', to: '11:00 AM' };
      }
      saveDaysState(dateStr);
    });
    renderAll();
    renderPlannedCalendar();
    showToast(`Blocked ${dates.length} day(s) for ${getStaffById(staffId)?.name}`);
  });
  donePlannedLeaveBtn.addEventListener('click', closePlannedLeaveModal);
  plannedLeaveModal.addEventListener('click', (e) => {
    if (e.target === plannedLeaveModal) closePlannedLeaveModal();
  });

  plannedStaffSelect.addEventListener('change', renderPlannedCalendar);
  plannedLeaveMode.addEventListener('change', () => {
    const isCustom = plannedLeaveMode.value === 'Custom';
    plannedFromTime.classList.toggle('hidden', !isCustom);
    plannedTimeSep.classList.toggle('hidden', !isCustom);
    plannedToTime.classList.toggle('hidden', !isCustom);
  });

  calPrevMonthBtn.addEventListener('click', () => {
    plannedCalMonth -= 1;
    if (plannedCalMonth < 0) {
      plannedCalMonth = 11;
      plannedCalYear -= 1;
    }
    renderPlannedCalendar();
  });

  calNextMonthBtn.addEventListener('click', () => {
    plannedCalMonth += 1;
    if (plannedCalMonth > 11) {
      plannedCalMonth = 0;
      plannedCalYear += 1;
    }
    renderPlannedCalendar();
  });

  editTimingsBtn.addEventListener('click', openTimingsModal);
  closeModalBtn.addEventListener('click', closeTimingsModal);
  timingsModal.addEventListener('click', (e) => {
    if (e.target === timingsModal) closeTimingsModal();
  });

  saveTimingsBtn.addEventListener('click', () => {
    modalBody.querySelectorAll('.timing-input').forEach((input) => {
      const val = input.value.trim();
      if (val) customTimings[input.dataset.slotId] = val;
      else delete customTimings[input.dataset.slotId];
    });
    saveCustomTimings();
    closeTimingsModal();
    renderAll();
    showToast('Shift timings saved!');
  });

  restoreDefaultsBtn.addEventListener('click', () => {
    customTimings = {};
    saveCustomTimings();
    openTimingsModal();
    renderAll();
    showToast('Restored default timings');
  });

  // Initial Render + Cloud Sync
  document.querySelectorAll('.dropdown .dropdown-toggle').forEach((toggleBtn) => {
    toggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const parent = toggleBtn.closest('.dropdown');
      const wasOpen = parent.classList.contains('open');
      document.querySelectorAll('.dropdown.open').forEach((d) => d.classList.remove('open'));
      if (!wasOpen) parent.classList.add('open');
    });
  });

  document.addEventListener('click', () => {
    document.querySelectorAll('.dropdown.open').forEach((d) => d.classList.remove('open'));
  });

  document.querySelectorAll('.dropdown-item').forEach((item) => {
    item.addEventListener('click', () => {
      document.querySelectorAll('.dropdown.open').forEach((d) => d.classList.remove('open'));
    });
  });

  const sideTabBar = document.getElementById('sideTabBar');
  if (sideTabBar) {
    sideTabBar.querySelectorAll('.side-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        const target = tab.dataset.sideTab;
        sideTabBar.querySelectorAll('.side-tab').forEach((t) => t.classList.toggle('active', t === tab));
        document.querySelectorAll('.side-tab-pane').forEach((pane) => {
          pane.classList.toggle('hidden', pane.dataset.sidePane !== target);
        });
      });
    });
  }

  renderAll();
  initCloudSync();

  if (hrPrevMonthBtn) {
    hrPrevMonthBtn.addEventListener('click', () => {
      hrMonthIdx -= 1;
      if (hrMonthIdx < 0) {
        hrMonthIdx = 11;
        hrMonthYear -= 1;
      }
      renderHrDashboard();
    });
  }

  if (hrNextMonthBtn) {
    hrNextMonthBtn.addEventListener('click', () => {
      hrMonthIdx += 1;
      if (hrMonthIdx > 11) {
        hrMonthIdx = 0;
        hrMonthYear += 1;
      }
      renderHrDashboard();
    });
  }

  if (hrSearchInput) {
    hrSearchInput.addEventListener('input', (e) => {
      hrSearchQuery = e.target.value;
      renderHrDashboard();
    });
  }

  if (hrExportCsvBtn) {
    hrExportCsvBtn.addEventListener('click', downloadHrMonthlyCsv);
  }

  // Multi-Day Schedule Matrix Export (PNG / CSV)
  function formatDDMMYYYY(iso) {
    const [y, m, d] = iso.split('-');
    return `${d}/${m}/${y}`;
  }

  function getSelectedMatrixCentres() {
    const checked = Array.from(matrixCentreChecks.querySelectorAll('input:checked')).map((el) => el.value);
    return BASE_CENTRES.filter((c) => checked.includes(c.id));
  }

  function buildMatrixData() {
    const from = matrixFromDate.value || currentDate;
    const to = matrixToDate.value || from;
    const roleCat = matrixRoleSelect.value || 'optom';
    const selectedCentres = getSelectedMatrixCentres();
    const dates = getDatesInRange(from, to);

    const roleLabels = {
      optom: 'Optom',
      doctor: 'Doctor',
      mlop: 'MLOP',
      admin_ot: 'Admin & OT',
      support: 'Support & Security',
      all: 'Full Staff',
    };

    const rows = dates.map((dateStr) => {
      const st = allDaysState[dateStr] || {
        leaves: [],
        leaveDurations: {},
        overrides: {},
        customCentres: null,
        camp: { enabled: false, name: '', members: [] },
      };
      const resolved = computeResolvedScheduleForDate(st, dateStr);
      const centreCells = {};

      selectedCentres.forEach((sc) => {
        const rc = resolved.resolvedCentres.find((c) => c.id === sc.id);
        if (!rc) {
          centreCells[sc.id] = '';
          return;
        }
        const names = [];
        rc.slots.forEach((slot) => {
          if (slot.isOnLeave || slot.isInCamp || slot.isMovedCovering) {
            if (slot.needsReplacement && slot.replacement) {
              if (roleCat === 'all' || slot.replacement.category === roleCat) {
                names.push(slot.replacement.name);
              }
            }
          } else {
            if (roleCat === 'all' || slot.staff?.category === roleCat) {
              names.push(slot.staff.name);
            }
          }
        });
        centreCells[sc.id] = names.join(', ');
      });

      const leaveNames = [];
      const seenLeave = new Set();
      resolved.resolvedCentres.forEach((rc) => {
        rc.slots.forEach((slot) => {
          if (!slot.isOnLeave || seenLeave.has(slot.staff.id)) return;
          if (roleCat !== 'all' && slot.staff?.category !== roleCat) return;
          seenLeave.add(slot.staff.id);
          const info = getLeaveDurationInfo(st, slot.staff.id);
          leaveNames.push(info.mode === 'Custom' ? `${slot.staff.name} (${info.label})` : slot.staff.name);
        });
      });

      const campNames = (resolved.campMembers || [])
        .map((id) => getStaffById(id))
        .filter((s) => s && (roleCat === 'all' || s.category === roleCat))
        .map((s) => s.name);

      return {
        dateStr,
        displayDate: formatDDMMYYYY(dateStr),
        centreCells,
        leaveText: leaveNames.join(', '),
        campText: campNames.join(', '),
      };
    });

    return {
      from,
      to,
      title: `${roleLabels[roleCat] || 'Staff'} Schedule (Centre wise)`,
      selectedCentres,
      rows,
    };
  }

  function computeResolvedScheduleForDate(dayState, dateStr) {
    const prevDate = currentDate;
    currentDate = dateStr;
    const res = computeResolvedSchedule(dayState);
    currentDate = prevDate;
    return res;
  }

  function renderMatrixPreview() {
    const data = buildMatrixData();
    const thCentres = data.selectedCentres.map((c) => `<th>${escapeHtml(c.name)}</th>`).join('');
    const bodyHtml =
      data.rows.length === 0
        ? `<tr><td colspan="${data.selectedCentres.length + 3}" style="text-align:center;">Select a valid date range.</td></tr>`
        : data.rows
            .map((r) => {
              const cells = data.selectedCentres
                .map((c) => `<td>${escapeHtml(r.centreCells[c.id] || '')}</td>`)
                .join('');
              return `
                <tr>
                  <td class="matrix-date-col">${r.displayDate}</td>
                  ${cells}
                  <td class="matrix-leave-col">${escapeHtml(r.leaveText)}</td>
                  <td class="matrix-camp-col">${escapeHtml(r.campText)}</td>
                </tr>
              `;
            })
            .join('');

    matrixPreviewSheet.innerHTML = `
      <div class="matrix-sheet-header">
        <div style="display:flex;align-items:center;gap:10px;">
          <img src="ZMEC Logo.png" alt="ZMEC Logo" style="height:34px;width:auto;" />
          <div>
            <div class="matrix-sheet-title">${escapeHtml(data.title)}</div>
            <div class="matrix-sheet-sub">${formatDDMMYYYY(data.from)} to ${formatDDMMYYYY(data.to)}</div>
          </div>
        </div>
      </div>
      <table class="matrix-table">
        <thead>
          <tr>
            <th>Date</th>
            ${thCentres}
            <th>Leave</th>
            <th>CAMP</th>
          </tr>
        </thead>
        <tbody>
          ${bodyHtml}
        </tbody>
      </table>
    `;
  }

  function openMatrixModal() {
    const wk = getWeekRangeISO(currentDate);
    if (!matrixFromDate.value) matrixFromDate.value = wk.from;
    if (!matrixToDate.value) {
      // Default Mon - Sat (6 days like their Excel sheet)
      matrixToDate.value = shiftDateISO(wk.from, 5);
    }
    if (currentUser && currentUser.scopeCategory !== 'all') {
      matrixRoleSelect.value = currentUser.scopeCategory;
      matrixRoleSelect.disabled = true;
    } else {
      matrixRoleSelect.disabled = false;
    }
    renderMatrixPreview();
    matrixExportModal.classList.remove('hidden');
  }

  function closeMatrixModal() {
    matrixExportModal.classList.add('hidden');
  }

  if (openMatrixExportBtn) openMatrixExportBtn.addEventListener('click', openMatrixModal);
  if (closeMatrixModalBtn) closeMatrixModalBtn.addEventListener('click', closeMatrixModal);
  if (matrixExportModal) {
    matrixExportModal.addEventListener('click', (e) => {
      if (e.target === matrixExportModal) closeMatrixModal();
    });
  }
  if (matrixFromDate) matrixFromDate.addEventListener('change', renderMatrixPreview);
  if (matrixToDate) matrixToDate.addEventListener('change', renderMatrixPreview);
  if (matrixRoleSelect) matrixRoleSelect.addEventListener('change', renderMatrixPreview);
  if (matrixCentreChecks) {
    matrixCentreChecks.querySelectorAll('input').forEach((cb) => {
      cb.addEventListener('change', renderMatrixPreview);
    });
  }

  if (downloadMatrixPngBtn) {
    downloadMatrixPngBtn.addEventListener('click', async () => {
      if (typeof window.html2canvas !== 'function') {
        showToast('Image export library is still loading.');
        return;
      }
      showToast('Generating table image...');
      try {
        const canvas = await window.html2canvas(matrixPreviewSheet, {
          scale: 2,
          backgroundColor: '#ffffff',
          useCORS: true,
        });
        const url = canvas.toDataURL('image/png');
        const a = document.createElement('a');
        a.href = url;
        a.download = `ZMEC_Schedule_${matrixFromDate.value}_to_${matrixToDate.value}.png`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        showToast('Saved multi-day schedule image!');
      } catch (err) {
        console.error('Matrix PNG error:', err);
        showToast('Could not generate image.');
      }
    });
  }

  if (downloadMatrixCsvBtn) {
    downloadMatrixCsvBtn.addEventListener('click', () => {
      const data = buildMatrixData();
      const header = ['Date', ...data.selectedCentres.map((c) => c.name), 'Leave', 'CAMP'];
      const csvRows = [header];
      data.rows.forEach((r) => {
        csvRows.push([
          r.displayDate,
          ...data.selectedCentres.map((c) => r.centreCells[c.id] || ''),
          r.leaveText,
          r.campText,
        ]);
      });
      const csvContent =
        '\uFEFF' +
        csvRows.map((row) => row.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\r\n');
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `ZMEC_Schedule_${data.from}_to_${data.to}.csv`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast('Downloaded multi-day CSV!');
    });
  }
})();
