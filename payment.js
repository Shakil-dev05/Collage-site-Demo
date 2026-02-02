   // Payment method selection
        document.querySelectorAll('.payment-method').forEach(method => {
            method.addEventListener('click', function() {
                document.querySelectorAll('.payment-method').forEach(m => m.classList.remove('selected'));
                this.classList.add('selected');
                
                const value = this.querySelector('input').value;
                const mobileBankingFields = document.getElementById('mobileBankingFields');
                
                if (value === 'bkash' || value === 'nagad' || value === 'rocket') {
                    mobileBankingFields.classList.add('active');
                } else {
                    mobileBankingFields.classList.remove('active');
                }
            });
        });

        // Update fee based on payment type
        document.getElementById('paymentType').addEventListener('change', function() {
            const baseFeeEl = document.getElementById('baseFee');
            const totalAmountEl = document.getElementById('totalAmount');
            
            let baseFee = 5000;
            switch(this.value) {
                case 'admission':
                    baseFee = 5000;
                    break;
                case 'monthly':
                    baseFee = 2000;
                    break;
                case 'exam':
                    baseFee = 1500;
                    break;
                case 'library':
                    baseFee = 500;
                    break;
                case 'sports':
                    baseFee = 300;
                    break;
                default:
                    baseFee = 5000;
            }
            
            const total = baseFee + 500 + 300 + 200;
            baseFeeEl.textContent = baseFee.toLocaleString('bn-BD') + ' টাকা';
            totalAmountEl.textContent = total.toLocaleString('bn-BD') + ' টাকা';
        });

        // Form submission
        document.getElementById('paymentForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const alertBox = document.getElementById('alertBox');
            const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked');
            
            if (!paymentMethod) {
                alert('দয়া করে একটি পেমেন্ট মেথড নির্বাচন করুন।');
                return;
            }
            
            // Show success message
            const receiptNo = 'PAY-' + Date.now().toString().slice(-8);
            alertBox.className = 'alert alert-success';
            alertBox.innerHTML = `
                <strong>✓ পেমেন্ট সফল হয়েছে!</strong><br><br>
                রসিদ নম্বর: <strong>${receiptNo}</strong><br>
                পেমেন্ট মেথড: <strong>${paymentMethod.value.toUpperCase()}</strong><br>
                পরিমাণ: <strong>${document.getElementById('totalAmount').textContent}</strong><br><br>
                <small>এই রসিদ নম্বরটি সংরক্ষণ করুন। আপনার মোবাইলে একটি নিশ্চিতকরণ SMS পাঠানো হয়েছে।</small>
            `;
            alertBox.style.display = 'block';
            window.scrollTo({ top: 0, behavior: 'smooth' });
            
            // Reset form
            setTimeout(() => {
                this.reset();
                document.querySelectorAll('.payment-method').forEach(m => m.classList.remove('selected'));
                document.getElementById('mobileBankingFields').classList.remove('active');
            }, 3000);
        });