let currentStep = 1;

        // Payment card selection
        document.querySelectorAll('.payment-card').forEach(card => {
            card.addEventListener('click', function() {
                document.querySelectorAll('.payment-card').forEach(c => c.classList.remove('selected'));
                this.classList.add('selected');
            });
        });

        // Update fee on payment type change
        document.getElementById('paymentType').addEventListener('change', function() {
            const baseFee = parseInt(this.selectedOptions[0].dataset.fee) || 5000;
            const total = baseFee + 500 + 500;
            
            document.getElementById('summaryBaseFee').textContent = baseFee.toLocaleString('bn-BD') + ' টাকা';
            document.getElementById('summaryTotal').textContent = total.toLocaleString('bn-BD');
            document.getElementById('summaryTotalBottom').textContent = total.toLocaleString('bn-BD') + ' টাকা';
        });

        // Update summary on input
        ['studentName', 'studentId', 'studentClass'].forEach(id => {
            document.getElementById(id).addEventListener('input', function() {
                if (id === 'studentName') {
                    document.getElementById('summaryName').textContent = this.value || '-';
                } else if (id === 'studentId') {
                    document.getElementById('summaryId').textContent = this.value || '-';
                } else if (id === 'studentClass') {
                    const text = this.selectedOptions[0]?.text || '-';
                    document.getElementById('summaryClass').textContent = text;
                }
            });
        });

        function nextStep(step) {
            // Validate current step
            const currentForm = document.querySelector(`.form-step[data-step="${currentStep}"]`);
            const inputs = currentForm.querySelectorAll('input[required], select[required]');
            let valid = true;
            
            inputs.forEach(input => {
                if (!input.value || (input.type === 'radio' && !document.querySelector(`input[name="${input.name}"]:checked`))) {
                    valid = false;
                    input.style.borderColor = '#f43b47';
                } else {
                    input.style.borderColor = '';
                }
            });
            
            if (!valid) {
                alert('দয়া করে সব তথ্য পূরণ করুন');
                return;
            }
            
            // Update confirmation details
            if (step === 3) {
                document.getElementById('confirmStudentId').textContent = document.getElementById('studentId').value;
                document.getElementById('confirmName').textContent = document.getElementById('studentName').value;
                document.getElementById('confirmClass').textContent = document.getElementById('studentClass').selectedOptions[0].text;
                const method = document.querySelector('input[name="paymentMethod"]:checked');
                document.getElementById('confirmMethod').textContent = method ? method.value.toUpperCase() : '-';
                document.getElementById('confirmTotal').textContent = document.getElementById('summaryTotal').textContent + ' টাকা';
            }
            
            // Move to next step
            document.querySelectorAll('.form-step').forEach(s => s.classList.remove('active'));
            document.querySelector(`.form-step[data-step="${step}"]`).classList.add('active');
            
            document.querySelectorAll('.step').forEach(s => s.classList.remove('active'));
            document.querySelector(`.step[data-step="${step}"]`).classList.add('active');
            
            for (let i = 1; i < step; i++) {
                document.querySelector(`.step[data-step="${i}"]`).classList.add('completed');
            }
            
            currentStep = step;
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        function prevStep(step) {
            document.querySelectorAll('.form-step').forEach(s => s.classList.remove('active'));
            document.querySelector(`.form-step[data-step="${step}"]`).classList.add('active');
            
            document.querySelectorAll('.step').forEach(s => s.classList.remove('active'));
            document.querySelector(`.step[data-step="${step}"]`).classList.add('active');
            
            currentStep = step;
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        // Form submission
        document.getElementById('paymentFormV2').addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Hide all steps
            document.querySelectorAll('.form-step').forEach(s => s.style.display = 'none');
            
            // Show success message
            const receiptNo = 'RCP-' + Date.now().toString().slice(-10);
            document.getElementById('receiptNumber').textContent = receiptNo;
            document.getElementById('successMessage').classList.add('show');
            
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });