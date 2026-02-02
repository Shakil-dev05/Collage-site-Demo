   // File upload display
        document.getElementById('photo').addEventListener('change', function(e) {
            document.getElementById('photoName').textContent = e.target.files[0]?.name || 'কোনো ফাইল নির্বাচিত হয়নি';
        });
        
        document.getElementById('marksheet').addEventListener('change', function(e) {
            document.getElementById('marksheetName').textContent = e.target.files[0]?.name || 'কোনো ফাইল নির্বাচিত হয়নি';
        });
        
        document.getElementById('birthCert').addEventListener('change', function(e) {
            document.getElementById('birthCertName').textContent = e.target.files[0]?.name || 'কোনো ফাইল নির্বাচিত হয়নি';
        });

        // Form submission
        document.getElementById('admissionForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const alertBox = document.getElementById('alertBox');
            const formData = new FormData(this);
            
            // Demo validation
            const termsChecked = document.getElementById('terms').checked;
            
            if (!termsChecked) {
                alertBox.className = 'alert alert-error';
                alertBox.textContent = '⚠ দয়া করে শর্তাবলী সম্মত হয়ে টিক চিহ্ন দিন।';
                alertBox.style.display = 'block';
                window.scrollTo({ top: 0, behavior: 'smooth' });
                return;
            }
            
            // Success
            alertBox.className = 'alert alert-success';
            alertBox.textContent = '✓ আপনার আবেদন সফলভাবে জমা হয়েছে!\n\nআপনার রেজিস্ট্রেশন নম্বর: ADM-2026-' + Math.floor(Math.random() * 10000) + '\n\nঅনুগ্রহ করে এই নম্বরটি সংরক্ষণ করুন। আপনার মোবাইলে একটি SMS পাঠানো হয়েছে।';
            alertBox.style.display = 'block';
            window.scrollTo({ top: 0, behavior: 'smooth' });
            
            // Reset form after 3 seconds
            setTimeout(() => {
                this.reset();
                alertBox.style.display = 'none';
            }, 5000);
        });