// শিক্ষকদের ডেটা - এখানে password এবং teacher ID change করলেই কাজ করবে
const teachers = {
    // ⚠️ গুরুত্বপূর্ণ: শিক্ষক আইডি পরিবর্তন করতে চাইলে:
    // 1. নিচের লাইনের key (যেমন "TECH001") পরিবর্তন করুন
    // 2. এবং teacherId প্রপার্টিও একই আইডি দিন
    
    "TECH001": {  // ← এই key টা পরিবর্তন করুন
        name: "প্রফেসর ড. মোহাম্মদ আলী",
        teacherId: "TECH001",  // ← এখানেও একই আইডি দিন
        password: "123456",  // ← পাসওয়ার্ড এখানে পরিবর্তন করুন
        image: "https://randomuser.me/api/portraits/men/32.jpg",
        designation: "অধ্যক্ষ",
        department: "প্রশাসন",
        subject: "পদার্থবিজ্ঞান",
        joiningDate: "১৫ জানুয়ারি ২০১০",
        mobile: "০১৭১২-১১১১১১",
        email: "ali@kenduacollege.edu.bd",
        qualification: "পিএইচডি (পদার্থবিজ্ঞান)",
        address: "কেন্দুয়া, নেত্রকোণা",
        totalClasses: "১২৫০",
        session: "২০২৫-২৬",
        totalStudents: "৪৫০"
    },
    
    "TECH002": {
        name: "সহযোগী অধ্যাপক রেহানা সুলতানা",
        teacherId: "TECH002",
        password: "123456",
        image: "https://randomuser.me/api/portraits/women/44.jpg",
        designation: "সহযোগী অধ্যাপক",
        department: "বিজ্ঞান",
        subject: "রসায়ন",
        joiningDate: "১০ মার্চ ২০১৩",
        mobile: "০১৮১২-২২২২২২",
        email: "rehana@kenduacollege.edu.bd",
        qualification: "এমএসসি (রসায়ন)",
        address: "ময়মনসিংহ",
        totalClasses: "৯৮০",
        session: "২০২৫-২৬",
        totalStudents: "২৮০"
    },
    
    "TECH003": {
        name: "সহকারী অধ্যাপক কামরুল হাসান",
        teacherId: "TECH003",
        password: "123456",
        image: "https://randomuser.me/api/portraits/men/52.jpg",
        designation: "সহকারী অধ্যাপক",
        department: "মানবিক",
        subject: "বাংলা সাহিত্য",
        joiningDate: "০৫ জুলাই ২০১৫",
        mobile: "০১৯১২-৩৩৩৩৩৩",
        email: "kamrul@kenduacollege.edu.bd",
        qualification: "এমএ (বাংলা)",
        address: "নেত্রকোণা সদর",
        totalClasses: "৮৫৫",
        session: "২০২৫-২৬",
        totalStudents: "৩২০"
    },
    
    "TECH004": {
        name: "প্রভাষক নাসরিন জাহান",
        teacherId: "TECH004",
        password: "123456",
        image: "https://randomuser.me/api/portraits/women/65.jpg",
        designation: "প্রভাষক",
        department: "বাণিজ্য",
        subject: "হিসাববিজ্ঞান",
        joiningDate: "২০ সেপ্টেম্বর ২০১৭",
        mobile: "০১৬১২-৪৪৪৪৪৪",
        email: "nasrin@kenduacollege.edu.bd",
        qualification: "এমকম (হিসাববিজ্ঞান)",
        address: "কেন্দুয়া, নেত্রকোণা",
        totalClasses: "৬৫০",
        session: "২০২৫-২৬",
        totalStudents: "২২০"
    },
    
    "TECH005": {
        name: "প্রভাষক তানভীর আহমেদ",
        teacherId: "TECH005",
        password: "123456",
        image: "https://randomuser.me/api/portraits/men/71.jpg",
        designation: "প্রভাষক",
        department: "বিজ্ঞান",
        subject: "গণিত",
        joiningDate: "১২ জানুয়ারি ২০১৯",
        mobile: "০১৫১২-৫৫৫৫৫৫",
        email: "tanvir@kenduacollege.edu.bd",
        qualification: "এমএসসি (গণিত)",
        address: "ঢাকা",
        totalClasses: "৫৪০",
        session: "২০২৫-২৬",
        totalStudents: "২৫০"
    },
    
    "TECH006": {
        name: "প্রভাষক সাজিদা আক্তার",
        teacherId: "TECH006",
        password: "123456",
        image: "https://randomuser.me/api/portraits/women/72.jpg",
        designation: "প্রভাষক",
        department: "মানবিক",
        subject: "ইংরেজি",
        joiningDate: "০৮ মে ২০২০",
        mobile: "০১৪১২-৬৬৬৬৬৬",
        email: "sajida@kenduacollege.edu.bd",
        qualification: "এমএ (ইংরেজি)",
        address: "কেন্দুয়া, নেত্রকোণা",
        totalClasses: "৪২০",
        session: "২০২৫-২৬",
        totalStudents: "১৯০"
    },
    
    "TECH007": {
        name: "প্রভাষক রাকিবুল ইসলাম",
        teacherId: "TECH007",
        password: "123456",
        image: "https://randomuser.me/api/portraits/men/85.jpg",
        designation: "প্রভাষক",
        department: "বাণিজ্য",
        subject: "ব্যবসায় সংগঠন ও ব্যবস্থাপনা",
        joiningDate: "১৫ আগস্ট ২০২১",
        mobile: "০১৩১২-৭৭৭৭৭৭",
        email: "rakibul@kenduacollege.edu.bd",
        qualification: "এমবিএ (ম্যানেজমেন্ট)",
        address: "নেত্রকোণা সদর",
        totalClasses: "৩৮৫",
        session: "২০২৫-২৬",
        totalStudents: "১৭৫"
    },
    
    "TECH008": {
        name: "প্রভাষক ফাতিমা জান্নাত",
        teacherId: "TECH008",
        password: "123456",
        image: "https://randomuser.me/api/portraits/women/90.jpg",
        designation: "প্রভাষক",
        department: "বিজ্ঞান",
        subject: "জীববিজ্ঞান",
        joiningDate: "২২ নভেম্বর ২০২২",
        mobile: "০১২১২-৮৮৮৮৮৮",
        email: "fatima@kenduacollege.edu.bd",
        qualification: "এমএসসি (প্রাণিবিদ্যা)",
        address: "ময়মনসিংহ",
        totalClasses: "৩২০",
        session: "২০২৫-২৬",
        totalStudents: "১৬০"
    },
    
    "TECH009": {
        name: "প্রভাষক মাহমুদুল হাসান",
        teacherId: "TECH009",
        password: "123456",
        image: "https://randomuser.me/api/portraits/men/95.jpg",
        designation: "প্রভাষক",
        department: "মানবিক",
        subject: "ইসলামের ইতিহাস ও সংস্কৃতি",
        joiningDate: "১০ ফেব্রুয়ারি ২০২৩",
        mobile: "০১১১২-৯৯৯৯৯৯",
        email: "mahmudul@kenduacollege.edu.bd",
        qualification: "এমএ (ইসলামিক স্টাডিজ)",
        address: "কেন্দুয়া, নেত্রকোণা",
        totalClasses: "২৮০",
        session: "২০২৫-২৬",
        totalStudents: "১৪৫"
    },
    
    "TECH010": {
        name: "প্রভাষক শারমিন সুলতানা",
        teacherId: "TECH010",
        password: "123456",
        image: "https://randomuser.me/api/portraits/women/88.jpg",
        designation: "প্রভাষক",
        department: "বাণিজ্য",
        subject: "অর্থনীতি",
        joiningDate: "০৫ এপ্রিল ২০২৪",
        mobile: "০১০১২-০০০০০০",
        email: "sharmin@kenduacollege.edu.bd",
        qualification: "এমএ (অর্থনীতি)",
        address: "ঢাকা",
        totalClasses: "২১৫",
        session: "২০২৫-২৬",
        totalStudents: "১২০"
    }
};

// Store current logged in teacher
let currentTeacher = null;

// Password toggle functions for login page
function togglePassword() {
    const passwordInput = document.getElementById('password');
    const toggleBtn = event.target;
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleBtn.textContent = '🙈';
    } else {
        passwordInput.type = 'password';
        toggleBtn.textContent = '👁️';
    }
}

// Password toggle functions for dashboard
function toggleCurrentPassword() {
    const input = document.getElementById('currentPassword');
    input.type = input.type === 'password' ? 'text' : 'password';
    event.target.textContent = input.type === 'password' ? '👁️' : '🙈';
}

function toggleNewPassword() {
    const input = document.getElementById('newPassword');
    input.type = input.type === 'password' ? 'text' : 'password';
    event.target.textContent = input.type === 'password' ? '👁️' : '🙈';
}

function toggleConfirmPassword() {
    const input = document.getElementById('confirmPassword');
    input.type = input.type === 'password' ? 'text' : 'password';
    event.target.textContent = input.type === 'password' ? '👁️' : '🙈';
}

// Logout function
function logout() {
    if (confirm('আপনি কি লগআউট করতে চান?')) {
        currentTeacher = null;
        document.getElementById('dashboardPage').classList.remove('active');
        document.getElementById('loginPage').style.display = 'flex';
        document.getElementById('loginForm').reset();
        document.getElementById('alertBox').style.display = 'none';
    }
}

// Forgot Password function
function forgotPassword() {
    const teacherId = prompt('আপনার শিক্ষক আইডি লিখুন:');
    
    if (!teacherId) {
        return;
    }
    
    if (teachers[teacherId.trim()]) {
        alert('পাসওয়ার্ড রিসেট করার জন্য কলেজ প্রশাসনে যোগাযোগ করুন:\n\n📞 মোবাইল: ০১৭১২-১১১১১১\n✉️ ইমেইল: admin@kenduacollege.edu.bd\n\nআপনার শিক্ষক আইডি: ' + teacherId.trim());
    } else {
        alert('⚠️ এই শিক্ষক আইডি খুঁজে পাওয়া যায়নি!\n\nদয়া করে সঠিক শিক্ষক আইডি লিখুন।');
    }
}

// Login Form Submit
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const teacherId = document.getElementById('teacherId').value.trim();
    const password = document.getElementById('password').value;
    const alertBox = document.getElementById('alertBox');
    
    console.log('Attempting login with:', teacherId);
    console.log('Teacher found:', teachers[teacherId] ? 'Yes' : 'No');
    
    // Check if teacher exists and password matches
    if (teachers[teacherId] && teachers[teacherId].password === password) {
        currentTeacher = teacherId;
        // Success - Show dashboard
        alertBox.className = 'alert alert-success';
        alertBox.textContent = '✓ লগইন সফল হয়েছে!';
        alertBox.style.display = 'block';
        
        setTimeout(() => {
            showDashboard(teachers[teacherId]);
        }, 1000);
    } else {
        // Error - Wrong credentials
        alertBox.className = 'alert alert-error';
        alertBox.textContent = '⚠ ভুল শিক্ষক আইডি বা পাসওয়ার্ড!';
        alertBox.style.display = 'block';
        
        setTimeout(() => {
            alertBox.style.display = 'none';
        }, 3000);
    }
});

// Show Dashboard with teacher data
function showDashboard(teacher) {
    document.getElementById('loginPage').style.display = 'none';
    document.getElementById('dashboardPage').classList.add('active');
    
    // Fill teacher data
    document.getElementById('teacherImage').src = teacher.image;
    document.getElementById('teacherName').textContent = teacher.name;
    document.getElementById('teacherIdDisplay').textContent = 'শিক্ষক আইডি: ' + teacher.teacherId;
    document.getElementById('designation').textContent = teacher.designation;
    document.getElementById('department').textContent = teacher.department;
    document.getElementById('subject').textContent = teacher.subject;
    document.getElementById('joiningDate').textContent = teacher.joiningDate;
    document.getElementById('mobile').textContent = teacher.mobile;
    document.getElementById('email').textContent = teacher.email;
    document.getElementById('qualification').textContent = teacher.qualification;
    document.getElementById('address').textContent = teacher.address;
    document.getElementById('totalClasses').textContent = teacher.totalClasses;
    document.getElementById('session').textContent = teacher.session;
    document.getElementById('totalStudents').textContent = teacher.totalStudents;
}

// Change Password Form Submit
document.getElementById('changePasswordForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const currentPassword = document.getElementById('currentPassword').value;
    const newPassword = document.getElementById('newPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const alertBox = document.getElementById('passwordAlert');
    
    // Validate current password
    if (teachers[currentTeacher].password !== currentPassword) {
        alertBox.className = 'alert alert-error';
        alertBox.textContent = '⚠ বর্তমান পাসওয়ার্ড ভুল!';
        alertBox.style.display = 'block';
        setTimeout(() => alertBox.style.display = 'none', 3000);
        return;
    }
    
    // Validate new password length
    if (newPassword.length < 6) {
        alertBox.className = 'alert alert-error';
        alertBox.textContent = '⚠ নতুন পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে!';
        alertBox.style.display = 'block';
        setTimeout(() => alertBox.style.display = 'none', 3000);
        return;
    }
    
    // Validate password confirmation
    if (newPassword !== confirmPassword) {
        alertBox.className = 'alert alert-error';
        alertBox.textContent = '⚠ নতুন পাসওয়ার্ড এবং নিশ্চিত পাসওয়ার্ড মিলছে না!';
        alertBox.style.display = 'block';
        setTimeout(() => alertBox.style.display = 'none', 3000);
        return;
    }
    
    // Update password
    teachers[currentTeacher].password = newPassword;
    
    // Show success message
    alertBox.className = 'alert alert-success';
    alertBox.textContent = '✓ পাসওয়ার্ড সফলভাবে পরিবর্তন হয়েছে!';
    alertBox.style.display = 'block';
    
    // Clear form
    document.getElementById('changePasswordForm').reset();
    
    setTimeout(() => {
        alertBox.style.display = 'none';
    }, 3000);
});