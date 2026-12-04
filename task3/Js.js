<small class="text-muted">الدرجات: [${newStudent.grades.join(" - ")}] | الحضور: ${newStudent.attendance}%</small>
                </div>
                <span class="badge bg-primary rounded-pill fs-6">المتوسط: ${avg}</span>
            </div>
        ;

        // تفريغ حقول الإدخال
        nameInput.value = "";
        grade1Input.value = "";
        grade2Input.value = "";
        grade3Input.value = "";
        attendanceInput.value = "";
        nameInput.focus();

    } catch (error) {
        // التقاط الخطأ وعرضه في صندوق رسائل الخطأ باللون الأحمر
        errorBox.textContent = error.message;
        errorBox.classList.remove("d-none");
    }
};

// ==========================================
// الخطوة 4: لجنة الرأفة (Filter, Map, Reduce)
// ==========================================
mercyBtn.onclick = function () {
    // 1. Filter: استخراج الطلاب الذين يقع متوسطهم بين 40 و 49
    const strugglingStudents = studentsList.filter(student => {
        const avg = student.getAverage();
        return avg >= 40 && avg <= 49;
    });

    // التحقق من وجود طلاب متعثرين لمنع القسمة على صفر
    if (strugglingStudents.length === 0) {
        mercyReportBox.innerHTML = 
            <div class="alert alert-info mb-0 text-center fw-semibold">
                لا يوجد طلاب متعثرون (متوسط درجاتهم بين 40 و 49) يستحقون درجات الرأفة حالياً.
            </div>
        ;
        return;
    }

    // 2. Map: إضافة 5 درجات رأفة لمتوسط كل طالب مستخرج
    const boostedStudents = strugglingStudents.map(student => {
        return {
            name: student.name,
            oldAvg: student.getAverage(),
            newAvg: student.getAverage() + 5
        };
    });

    // 3. Reduce: حساب مجموع المتوسطات الجديدة ثم القسمة على عددهم
    const totalNewAvg = boostedStudents.reduce((sum, item) => sum + item.newAvg, 0);
    const generalAvgAfterMercy = (totalNewAvg / boostedStudents.length).toFixed(2);

    // استخراج أسماء الطلاب المستفيدين
    const namesList = boostedStudents.map(s => ${s.name} (${s.newAvg.toFixed(1)})).join(" ، ");

    // 4. الطباعة على الشاشة باستخدام قوالب النصوص ${}
    mercyReportBox.innerHTML = 
        <div class="alert alert-success border-success">
            <h5 class="fw-bold mb-3">ملخص قرارات لجنة الرأفة:</h5>
            <ul class="list-unstyled mb-0">
                <li class="mb-2"><strong>عدد الطلاب المتعثرين المستفيدين:</strong> ${boostedStudents.length} طالب/ة</li>
                <li class="mb-2"><strong>أسماء الطلاب (بعد إضافة 5 درجات):</strong> ${namesList}</li>
                <li><strong>المتوسط العام لدرجاتهم بعد التعديل:</strong> <span class="badge bg-success fs-6">${generalAvgAfterMercy}</span></li>
            </ul>
        </div>
    `;
};