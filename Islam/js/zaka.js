
// ==============================================
// حاسبة المواريث - النسخة المحسّنة
// الحفاظ على جميع أسماء id و class في HTML
// ==============================================

(function () {

    // ==========================================
    // 1- قفل الزوج والزوجة وإدارة الحقول
    // ==========================================

    function initSpouseLock() {
        const husbandInput = document.getElementById('زوج');
        const wifeInput = document.getElementById('زوجة');

        if (!husbandInput || !wifeInput) return;

        // السماح بأربع زوجات دون تعديل HTML
        wifeInput.max = '4';

        function syncSpouses(changed) {
            const husbandCount = Number(husbandInput.value) || 0;
            const wifeCount = Number(wifeInput.value) || 0;

            if (changed === 'زوج' && husbandCount > 0) {
                wifeInput.value = 0;
                wifeInput.disabled = true;
                husbandInput.disabled = false;
            } else if (changed === 'زوجة' && wifeCount > 0) {
                husbandInput.value = 0;
                husbandInput.disabled = true;
                wifeInput.disabled = false;
            } else if (husbandCount === 0 && wifeCount === 0) {
                husbandInput.disabled = false;
                wifeInput.disabled = false;
            } else if (husbandCount > 0) {
                wifeInput.value = 0;
                wifeInput.disabled = true;
                husbandInput.disabled = false;
            } else {
                husbandInput.value = 0;
                husbandInput.disabled = true;
                wifeInput.disabled = false;
            }
        }

        husbandInput.addEventListener('input', () => syncSpouses('زوج'));
        wifeInput.addEventListener('input', () => syncSpouses('زوجة'));

        syncSpouses();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initSpouseLock);
    } else {
        initSpouseLock();
    }

    // ==========================================
    // 2- دالة حساب المواريث
    // ==========================================

    window.calculateInheritance = function calculateInheritance() {

        const estateInput = document.getElementById('estate');
        const resultBox = document.getElementById('result');
        const resultContent = document.getElementById('resultContent');

        if (!estateInput || !resultBox || !resultContent) {
            alert('تعذر العثور على عناصر الحاسبة في الصفحة. راجع HTML.');
            return;
        }

        resultBox.style.display = 'none';
        resultContent.innerHTML = '';

        const estate = Number(estateInput.value);

        if (!Number.isFinite(estate) || estate <= 0) {
            alert('من فضلك أدخل قيمة صحيحة للتركة.');
            estateInput.focus();
            return;
        }

        // ==========================================
        // 3- قراءة جميع الورثة
        // ==========================================

        const fieldIds = [
            'زوج', 'زوجة', 'أب', 'أم', 'جد',
            'جدة_لأم', 'جدة_لأب',
            'ابن', 'بنت', 'ابن_ابن', 'بنت_ابن',
            'أخ_ش', 'أخت_ش',
            'أخ_لأب', 'أخت_لأب',
            'أخ_لأم', 'أخت_لأم',
            'عم_ش', 'ابن_عم'
        ];

        const heirs = {};

        for (const id of fieldIds) {

            const element = document.getElementById(id);

            if (!element) {
                alert('حقل غير موجود في HTML: ' + id);
                return;
            }

            const value = element.value.trim() === ''
                ? 0
                : Number(element.value);

            if (!Number.isFinite(value) ||
                value < 0 ||
                !Number.isInteger(value)) {

                alert('أعداد الورثة يجب أن تكون أعدادًا صحيحة غير سالبة. راجع الحقل: ' + id);
                element.focus();
                return;
            }

            heirs[id] = value;
        }

        const oneOnly = ['زوج', 'أب', 'أم', 'جد'];

        for (const id of oneOnly) {
            if (heirs[id] > 1) {
                alert('لا يجوز إدخال أكثر من شخص واحد في الحقل: ' + id);
                document.getElementById(id).focus();
                return;
            }
        }

        const h = heirs;

        const husband = h['زوج'];
        const wives = h['زوجة'];

        const father = h['أب'];
        const mother = h['أم'];
        const grandfather = h['جد'];

        const maternalGrandmother = h['جدة_لأم'];
        const paternalGrandmother = h['جدة_لأب'];

        const sons = h['ابن'];
        const daughters = h['بنت'];

        const grandsons = h['ابن_ابن'];
        const granddaughters = h['بنت_ابن'];

        const fullBrothers = h['أخ_ش'];
        const fullSisters = h['أخت_ش'];

        const paternalBrothers = h['أخ_لأب'];
        const paternalSisters = h['أخت_لأب'];

        const uterineBrothers = h['أخ_لأم'];
        const uterineSisters = h['أخت_لأم'];

        const fullUncles = h['عم_ش'];
        const fullUncleSons = h['ابن_عم'];

        if (husband > 0 && wives > 0) {
            alert('لا يمكن الجمع بين الزوج والزوجة في المسألة نفسها.');
            return;
        }

        if (wives > 4) {
            alert('عدد الزوجات لا يجوز أن يزيد على أربع.');
            document.getElementById('زوجة').focus();
            return;
        }

        // ==========================================
        // 4- تحديد الفروع والإخوة
        // ==========================================

        const hasDescendant =
            sons + daughters + grandsons + granddaughters > 0;

        const hasMaleDescendant =
            sons > 0 || grandsons > 0;

        const hasFemaleDescendant =
            daughters > 0 || granddaughters > 0;

        const totalSiblings =
            fullBrothers + fullSisters +
            paternalBrothers + paternalSisters +
            uterineBrothers + uterineSisters;

        const totalUterineSiblings =
            uterineBrothers + uterineSisters;

        const totalFullOrPaternalSiblings =
            fullBrothers + fullSisters +
            paternalBrothers + paternalSisters;

        // ==========================================
        // 5- إيقاف المسائل شديدة التعقيد
        // ==========================================

        if (grandfather > 0 && totalFullOrPaternalSiblings > 0) {

            alert(
                'هذه المسألة اجتمع فيها الجد مع إخوة أشقاء أو إخوة لأب. ' +
                'وهي من المسائل الدقيقة التي تختلف تفاصيلها باختلاف صورة المسألة؛ ' +
                'لذلك أوقفنا الحساب الآلي حتى لا يظهر توزيع غير موثوق. ' +
                'تُراجع مع متخصص في الفرائض.'
            );

            return;
        }

        if (totalUterineSiblings > 0 && fullBrothers > 0) {

            alert(
                'هذه الصورة قد تدخل في المسألة المشتركة لاجتماع الإخوة لأم مع أخ شقيق. ' +
                'أوقفنا الحساب الآلي منعًا لإظهار قسمة مختلف فيها دون بيان تفصيلها.'
            );

            return;
        }

        // ==========================================
        // 6- تجهيز الأنصبة والنتائج
        // ==========================================

        const results = [];
        const excluded = [];

        const shares = Object.create(null);
        const counts = Object.create(null);

        const SCALE = 24;

        function addShare(key, units, count) {

            if (!Number.isFinite(units) || units <= 0) return;

            shares[key] = (shares[key] || 0) + units;
            counts[key] = count || 1;
        }

        function addExcluded(name, reason) {

            if (!excluded.some(item => item.name === name)) {
                excluded.push({ name, reason });
            }
        }

        // ==========================================
        // 7- نصيب الزوج والزوجة
        // ==========================================

        const husbandUnits =
            husband > 0 ? (hasDescendant ? 6 : 12) : 0;

        const wifeUnits =
            wives > 0 ? (hasDescendant ? 3 : 6) : 0;

        if (husband > 0) {
            addShare('الزوج', husbandUnits, 1);
        }

        if (wives > 0) {
            addShare('زوجة', wifeUnits, wives);
        }

        // ==========================================
        // 8- نصيب الأم
        // ==========================================

        const isUmariyyah =
            father > 0 &&
            mother > 0 &&
            !hasDescendant &&
            totalSiblings < 2 &&
            (husband > 0 || wives > 0);

        if (mother > 0) {

            if (hasDescendant || totalSiblings >= 2) {

                addShare('الأم', 4, 1);

            } else if (isUmariyyah) {

                const spouseUnits = husbandUnits || wifeUnits;

                addShare(
                    'الأم',
                    (SCALE - spouseUnits) / 3,
                    1
                );

            } else {

                addShare('الأم', 8, 1);
            }
        }

        // ==========================================
        // 9- الأب
        // ==========================================

        if (father > 0 && hasDescendant) {
            addShare('الأب', 4, 1);
        }

        // ==========================================
        // 10- الجد
        // ==========================================

        if (grandfather > 0 && father === 0 && hasDescendant) {
            addShare('الجد', 4, 1);
        }

        // ==========================================
        // 11- البنات
        // ==========================================

        if (sons === 0 && daughters > 0) {

            addShare(
                'بنات',
                daughters === 1 ? 12 : 16,
                daughters
            );
        }

        // ==========================================
        // 12- أبناء وبنات الابن
        // ==========================================

        if (sons > 0) {

            // الابن يحجب أبناء الابن وبناته.

        } else if (grandsons > 0) {

            // ابن الابن يعصب بنت الابن في درجته.

        } else if (granddaughters > 0) {

            if (daughters === 0) {

                addShare(
                    'بنات ابن',
                    granddaughters === 1 ? 12 : 16,
                    granddaughters
                );

            } else if (daughters === 1) {

                addShare('بنات ابن', 4, granddaughters);
            }
        }

        // ==========================================
        // 13- الإخوة لأم
        // ==========================================

        if (
            totalUterineSiblings > 0 &&
            !hasDescendant &&
            father === 0 &&
            grandfather === 0
        ) {

            const uterineUnits =
                totalUterineSiblings === 1 ? 4 : 8;

            if (uterineBrothers > 0) {

                addShare(
                    'إخوة لأم',
                    uterineUnits * uterineBrothers / totalUterineSiblings,
                    uterineBrothers
                );
            }

            if (uterineSisters > 0) {

                addShare(
                    'أخوات لأم',
                    uterineUnits * uterineSisters / totalUterineSiblings,
                    uterineSisters
                );
            }
        }

        // ==========================================
        // 14- الجدات
        // ==========================================

        if (mother === 0) {

            const eligibleMaternal = maternalGrandmother;

            const eligiblePaternal =
                father === 0 ? paternalGrandmother : 0;

            const totalEligibleGrandmothers =
                eligibleMaternal + eligiblePaternal;

            if (totalEligibleGrandmothers > 0) {

                if (eligibleMaternal > 0) {

                    addShare(
                        'الجدة لأم',
                        4 * eligibleMaternal / totalEligibleGrandmothers,
                        eligibleMaternal
                    );
                }

                if (eligiblePaternal > 0) {

                    addShare(
                        'الجدة لأب',
                        4 * eligiblePaternal / totalEligibleGrandmothers,
                        eligiblePaternal
                    );
                }
            }
        }

        // ==========================================
        // 15- الإخوة الأشقاء
        // ==========================================

        const siblingsBlockedByAscendantOrMaleDesc =
            father > 0 ||
            grandfather > 0 ||
            hasMaleDescendant;

        if (!siblingsBlockedByAscendantOrMaleDesc) {

            if (fullBrothers > 0) {

                // عصبة بالنفس مع الأخوات.

            } else if (fullSisters > 0 && hasFemaleDescendant) {

                // عصبة مع الغير.

            } else if (fullSisters > 0) {

                addShare(
                    'أخوات شقيقات',
                    fullSisters === 1 ? 12 : 16,
                    fullSisters
                );
            }
        }

        // ==========================================
        // 16- الإخوة والأخوات لأب
        // ==========================================

        if (
            !siblingsBlockedByAscendantOrMaleDesc &&
            fullBrothers === 0
        ) {

            if (
                paternalBrothers === 0 &&
                paternalSisters > 0
            ) {

                if (fullSisters === 0) {

                    if (hasFemaleDescendant) {

                        // عصبة مع الغير.

                    } else {

                        addShare(
                            'أخوات لأب',
                            paternalSisters === 1 ? 12 : 16,
                            paternalSisters
                        );
                    }

                } else if (
                    fullSisters === 1 &&
                    !hasFemaleDescendant
                ) {

                    addShare('أخوات لأب', 4, paternalSisters);
                }
            }
        }

        // ==========================================
        // 17- حساب مجموع الفروض
        // ==========================================

        let allocatedUnits =
            Object.values(shares).reduce(
                (sum, value) => sum + value,
                0
            );

        let base = SCALE;

        let awlApplied = false;
        let raddApplied = false;
        let asabaUsed = '';

        // ==========================================
        // 18- العول
        // ==========================================

        if (allocatedUnits > SCALE) {

            base = allocatedUnits;
            awlApplied = true;

        } else if (allocatedUnits < SCALE) {

            let remainder = SCALE - allocatedUnits;

            // ==========================================
            // 19- توزيع العصبات
            // ==========================================

            function distributeAsaba(
                key,
                maleCount,
                femaleCount,
                label
            ) {

                const parts =
                    maleCount * 2 + femaleCount;

                if (parts <= 0 || remainder <= 0) {
                    return false;
                }

                if (maleCount > 0) {

                    addShare(
                        key.male,
                        remainder * maleCount * 2 / parts,
                        maleCount
                    );
                }

                if (femaleCount > 0) {

                    addShare(
                        key.female,
                        remainder * femaleCount / parts,
                        femaleCount
                    );
                }

                remainder = 0;
                asabaUsed = label;

                return true;
            }

            // ترتيب العصبات

            if (sons > 0) {

                distributeAsaba(
                    { male: 'أبناء', female: 'بنات' },
                    sons,
                    daughters,
                    'الأبناء والبنات'
                );

            } else if (grandsons > 0) {

                distributeAsaba(
                    { male: 'أبناء ابن', female: 'بنات ابن' },
                    grandsons,
                    granddaughters,
                    'أبناء وبنات الابن'
                );

            } else if (father > 0) {

                addShare('الأب', remainder, 1);

                remainder = 0;
                asabaUsed = 'الأب';

            } else if (grandfather > 0) {

                addShare('الجد', remainder, 1);

                remainder = 0;
                asabaUsed = 'الجد';

            } else if (
                !siblingsBlockedByAscendantOrMaleDesc &&
                fullBrothers > 0
            ) {

                distributeAsaba(
                    { male: 'إخوة أشقاء', female: 'أخوات شقيقات' },
                    fullBrothers,
                    fullSisters,
                    'الإخوة والأخوات الأشقاء'
                );

            } else if (
                !siblingsBlockedByAscendantOrMaleDesc &&
                fullSisters > 0 &&
                hasFemaleDescendant
            ) {

                addShare(
                    'أخوات شقيقات',
                    remainder,
                    fullSisters
                );

                remainder = 0;
                asabaUsed = 'الأخوات الشقيقات مع الفرع الأنثى';

            } else if (
                !siblingsBlockedByAscendantOrMaleDesc &&
                paternalBrothers > 0 &&
                fullBrothers === 0
            ) {

                distributeAsaba(
                    { male: 'إخوة لأب', female: 'أخوات لأب' },
                    paternalBrothers,
                    paternalSisters,
                    'الإخوة والأخوات لأب'
                );

            } else if (
                !siblingsBlockedByAscendantOrMaleDesc &&
                fullSisters === 0 &&
                paternalSisters > 0 &&
                hasFemaleDescendant
            ) {

                addShare(
                    'أخوات لأب',
                    remainder,
                    paternalSisters
                );

                remainder = 0;
                asabaUsed = 'الأخوات لأب مع الفرع الأنثى';

            } else if (
                fullUncles > 0 &&
                !hasMaleDescendant &&
                father === 0 &&
                grandfather === 0 &&
                fullBrothers === 0 &&
                paternalBrothers === 0 &&
                !(fullSisters > 0 && hasFemaleDescendant) &&
                !(paternalSisters > 0 && hasFemaleDescendant)
            ) {

                addShare('العم الشقيق', remainder, fullUncles);

                remainder = 0;
                asabaUsed = 'العم الشقيق';

            } else if (
                fullUncleSons > 0 &&
                !hasMaleDescendant &&
                father === 0 &&
                grandfather === 0 &&
                fullBrothers === 0 &&
                paternalBrothers === 0 &&
                fullUncles === 0 &&
                !(fullSisters > 0 && hasFemaleDescendant) &&
                !(paternalSisters > 0 && hasFemaleDescendant)
            ) {

                addShare('ابن العم', remainder, fullUncleSons);

                remainder = 0;
                asabaUsed = 'ابن العم الشقيق';
            }

            // ==========================================
            // 20- الرد
            // ==========================================

            if (remainder > 0.0000001) {

                const eligibleKeys =
                    Object.keys(shares).filter(
                        key =>
                            key !== 'الزوج' &&
                            key !== 'زوجة' &&
                            shares[key] > 0
                    );

                const eligibleTotal =
                    eligibleKeys.reduce(
                        (sum, key) => sum + shares[key],
                        0
                    );

                if (eligibleTotal > 0) {

                    eligibleKeys.forEach(key => {

                        shares[key] +=
                            remainder *
                            (shares[key] / eligibleTotal);
                    });

                    raddApplied = true;
                    remainder = 0;
                }
            }
        }

        // ==========================================
        // 21- أسباب الحجب
        // ==========================================

        function blockReason(id) {

            if (id === 'جد') {
                return father > 0
                    ? 'محجوب بالأب'
                    : 'لم يثبت له نصيب في هذه الصورة';
            }

            if (id === 'جدة_لأم') {
                return mother > 0
                    ? 'محجوبة بالأم'
                    : 'لم تستحق السدس في هذه الصورة';
            }

            if (id === 'جدة_لأب') {

                if (mother > 0) return 'محجوبة بالأم';

                if (father > 0) return 'محجوبة بالأب';

                return 'لم تستحق السدس في هذه الصورة';
            }

            if (id === 'ابن_ابن' || id === 'بنت_ابن') {

                if (sons > 0) return 'محجوب بالابن';

                if (
                    id === 'بنت_ابن' &&
                    grandsons === 0 &&
                    daughters >= 2
                ) {
                    return 'محجوبة بالبنتين فأكثر لاستكمال الثلثين';
                }
            }

            if (id === 'أخ_لأم' || id === 'أخت_لأم') {

                if (hasDescendant) {
                    return 'محجوب بالفرع الوارث';
                }

                if (father > 0 || grandfather > 0) {
                    return 'محجوب بالأب أو الجد الصحيح';
                }
            }

            if (
                ['أخ_ش', 'أخت_ش', 'أخ_لأب', 'أخت_لأب'].includes(id)
            ) {

                if (father > 0) return 'محجوب بالأب';

                if (grandfather > 0) {
                    return 'مسألة الجد مع الإخوة تحتاج تفصيلًا خاصًا';
                }

                if (hasMaleDescendant) {
                    return 'محجوب بالفرع الوارث المذكر';
                }

                if (
                    (id === 'أخ_لأب' || id === 'أخت_لأب') &&
                    fullBrothers > 0
                ) {
                    return 'محجوب بالأخ الشقيق';
                }

                if (
                    (id === 'أخ_لأب' || id === 'أخت_لأب') &&
                    fullSisters > 0 &&
                    hasFemaleDescendant
                ) {
                    return 'محجوب بالأخت الشقيقة التي صارت عصبة مع الغير';
                }

                if (
                    id === 'أخت_لأب' &&
                    fullSisters >= 2 &&
                    paternalBrothers === 0
                ) {
                    return 'محجوبة بالأختين الشقيقتين';
                }

                if (
                    id === 'أخت_لأب' &&
                    fullSisters > 0 &&
                    hasFemaleDescendant
                ) {
                    return 'محجوبة بالأخت الشقيقة التي صارت عصبة مع الغير';
                }
            }

            if (id === 'عم_ش') {

                if (father > 0) return 'محجوب بالأب';

                if (grandfather > 0) return 'محجوب بالجد الصحيح';

                if (hasMaleDescendant) return 'محجوب بالفرع الوارث المذكر';

                if (fullBrothers > 0 || paternalBrothers > 0) {
                    return 'محجوب بالأخ الأقرب';
                }

                if (
                    (fullSisters > 0 || paternalSisters > 0) &&
                    hasFemaleDescendant
                ) {
                    return 'محجوب بالأخت التي صارت عصبة مع الغير';
                }
            }

            if (id === 'ابن_عم') {

                if (fullUncles > 0) {
                    return 'محجوب بالعم الشقيق الأقرب';
                }

                if (father > 0) return 'محجوب بالأب';

                if (grandfather > 0) return 'محجوب بالجد الصحيح';

                if (hasMaleDescendant) return 'محجوب بالفرع الوارث المذكر';

                if (fullBrothers > 0 || paternalBrothers > 0) {
                    return 'محجوب بالأخ الأقرب';
                }

                if (
                    (fullSisters > 0 || paternalSisters > 0) &&
                    hasFemaleDescendant
                ) {
                    return 'محجوب بالأخت التي صارت عصبة مع الغير';
                }
            }

            return 'لم يبق له نصيب بعد الفروض والعصبات أو حُجب بمن هو أقرب';
        }

        // ==========================================
        // 22- أسماء الورثة
        // ==========================================

        const heirLabels = {

            'زوج': 'الزوج',
            'زوجة': 'الزوجة',

            'أب': 'الأب',
            'أم': 'الأم',
            'جد': 'الجد',

            'جدة_لأم': 'الجدة لأم',
            'جدة_لأب': 'الجدة لأب',

            'ابن': 'الابن',
            'بنت': 'البنت',

            'ابن_ابن': 'ابن الابن',
            'بنت_ابن': 'بنت الابن',

            'أخ_ش': 'الأخ الشقيق',
            'أخت_ش': 'الأخت الشقيقة',

            'أخ_لأب': 'الأخ لأب',
            'أخت_لأب': 'الأخت لأب',

            'أخ_لأم': 'الأخ لأم',
            'أخت_لأم': 'الأخت لأم',

            'عم_ش': 'العم الشقيق',
            'ابن_عم': 'ابن العم الشقيق'
        };

        const keyByInput = {

            'زوج': 'الزوج',
            'زوجة': 'زوجة',

            'أب': 'الأب',
            'أم': 'الأم',
            'جد': 'الجد',

            'جدة_لأم': 'الجدة لأم',
            'جدة_لأب': 'الجدة لأب',

            'ابن': 'أبناء',
            'بنت': 'بنات',

            'ابن_ابن': 'أبناء ابن',
            'بنت_ابن': 'بنات ابن',

            'أخ_ش': 'إخوة أشقاء',
            'أخت_ش': 'أخوات شقيقات',

            'أخ_لأب': 'إخوة لأب',
            'أخت_لأب': 'أخوات لأب',

            'أخ_لأم': 'إخوة لأم',
            'أخت_لأم': 'أخوات لأم',

            'عم_ش': 'العم الشقيق',
            'ابن_عم': 'ابن العم'
        };

        // ==========================================
        // 23- تسجيل المحجوبين
        // ==========================================

        for (const id of fieldIds) {

            if (h[id] > 0) {

                const key = keyByInput[id];

                if (!shares[key] || shares[key] <= 0) {

                    addExcluded(
                        heirLabels[id],
                        blockReason(id)
                    );
                }
            }
        }

        // ==========================================
        // 24- تنسيق أسماء الورثة
        // ==========================================

        const arabicNames = {

            'بنات': {
                one: 'بنت',
                two: 'بنتان',
                many: 'بنات'
            },

            'أبناء': {
                one: 'ابن',
                two: 'ابنان',
                many: 'أبناء'
            },

            'زوجة': {
                one: 'زوجة',
                two: 'زوجتان',
                many: 'زوجات'
            },

            'أبناء ابن': {
                one: 'ابن ابن',
                two: 'ابنا ابن',
                many: 'أبناء ابن'
            },

            'بنات ابن': {
                one: 'بنت ابن',
                two: 'بنتا ابن',
                many: 'بنات ابن'
            },

            'إخوة لأم': {
                one: 'أخ لأم',
                two: 'أخوان لأم',
                many: 'إخوة لأم'
            },

            'أخوات لأم': {
                one: 'أخت لأم',
                two: 'أختان لأم',
                many: 'أخوات لأم'
            },

            'إخوة أشقاء': {
                one: 'أخ شقيق',
                two: 'أخوان شقيقان',
                many: 'إخوة أشقاء'
            },

            'أخوات شقيقات': {
                one: 'أخت شقيقة',
                two: 'أختان شقيقتان',
                many: 'أخوات شقيقات'
            },

            'إخوة لأب': {
                one: 'أخ لأب',
                two: 'أخوان لأب',
                many: 'إخوة لأب'
            },

            'أخوات لأب': {
                one: 'أخت لأب',
                two: 'أختان لأب',
                many: 'أخوات لأب'
            },

            'الجدة لأم': {
                one: 'الجدة لأم',
                two: 'جدتان لأم',
                many: 'جدات لأم'
            },

            'الجدة لأب': {
                one: 'الجدة لأب',
                two: 'جدتان لأب',
                many: 'جدات لأب'
            },

            'العم الشقيق': {
                one: 'العم الشقيق',
                two: 'عمان شقيقان',
                many: 'أعمام أشقاء'
            },

            'ابن العم': {
                one: 'ابن العم الشقيق',
                two: 'ابنا العم الشقيق',
                many: 'أبناء العم الأشقاء'
            }
        };

        function numberText(value) {

            return Number(value).toLocaleString('en-US', {
                minimumFractionDigits: 0,
                maximumFractionDigits: 2
            });
        }

        function nameText(key, count) {

            const data = arabicNames[key];

            if (!data) return key;

            if (count === 1) return data.one;

            if (count === 2) return data.two;

            return `${count} ${data.many}`;
        }

        // ==========================================
        // 25- تحويل الأسهم إلى مبالغ مالية
        // ==========================================

        for (const key of Object.keys(shares)) {

            if (shares[key] <= 0) continue;

            const amount =
                (shares[key] / base) * estate;

            const count = counts[key] || 1;

            const percent =
                (amount / estate) * 100;

            const perPerson =
                amount / count;

            results.push({
                key,
                amount,
                count,
                percent,
                perPerson
            });
        }

        // ==========================================
        // 26- عرض النتائج
        // ==========================================

        let html = '';

        results.forEach(item => {

            html += `
                <div class="result-row"
                     style="display:flex;
                            justify-content:space-between;
                            direction:rtl;
                            padding:8px 0;
                            border-bottom:1px solid #eee;
                            gap:12px;">

                    <span>
                        ${nameText(item.key, item.count)}
                        :
                        <b>${numberText(item.amount)} جنيه</b>

                        ${
                            item.count > 1
                            ? `
                                <span style="color:#666;font-size:0.9em;">
                                    (نصيب الفرد:
                                    ${numberText(item.perPerson)}
                                    جنيه)
                                </span>
                              `
                            : ''
                        }
                    </span>

                    <span dir="ltr"
                          style="font-weight:bold;white-space:nowrap;">
                        | ${item.percent.toFixed(2)} %
                    </span>

                </div>
            `;
        });

        // ==========================================
        // 27- رسائل العول والرد والعصبات
        // ==========================================

        if (awlApplied) {

            html += `
                <div style="margin-top:10px;color:#B8860B;font-weight:bold;">
                    تم تطبيق العَول؛ فقُسمت الأنصبة بنسبة فروضها.
                </div>
            `;
        }

        if (raddApplied) {

            html += `
                <div style="margin-top:10px;color:#B8860B;font-weight:bold;">
                    تم تطبيق الرَّد على أصحاب الفروض المستحقين له،
                    دون الزوج أو الزوجة.
                </div>
            `;
        }

        if (asabaUsed) {

            html += `
                <div style="margin-top:10px;color:#B8860B;">
                    الباقي بعد الفروض للعصبة: ${asabaUsed}.
                </div>
            `;
        }

        // ==========================================
        // 28- عرض الورثة المحجوبين
        // ==========================================

        if (excluded.length) {

            html += `
                <div style="
                    margin-top:15px;
                    background:black;
                    border:1px solid black;
                    border-radius:8px;
                    padding:10px 20px;
                ">

                    <h4 style="
                        margin-bottom:10px;
                        color:#B8860B;
                    ">
                        ورثة غير مستحقين (محجوبون أو لم يبق لهم نصيب)
                    </h4>
            `;

            excluded.forEach(item => {

                html += `
                    <div style="
                        display:flex;
                        justify-content:space-between;
                        align-items:flex-start;
                        gap:12px;
                        padding:6px 0;
                        color:#B8860B;
                        font-size:17px;
                        margin-right:10px;
                        border-bottom:1px solid #444;
                    ">

                        <span>${item.name}</span>

                        <span style="
                            font-size:15px;
                            color:#bbb;
                            text-align:left;
                        ">
                            ${item.reason}
                        </span>

                    </div>
                `;
            });

            html += `</div>`;
        }

        // ==========================================
        // 29- حساب إجمالي الموزع والباقي
        // ==========================================

        const shareTotal =
            Object.values(shares).reduce(
                (sum, value) => sum + value,
                0
            );

        const assignedUnits =
            Math.min(shareTotal, base);

        const unassignedUnits =
            Math.max(0, base - assignedUnits);

        const distributedMoney =
            (assignedUnits / base) * estate;

        const unassignedMoney =
            (unassignedUnits / base) * estate;

        const distributedPercent =
            (assignedUnits / base) * 100;

        html += `
            <div class="result-row total-row"
                 style="
                    display:flex;
                    justify-content:space-between;
                    direction:rtl;
                    padding:10px 0;
                    font-weight:bold;
                    border-top:2px solid #333;
                    margin-top:10px;
                    gap:12px;
                 ">

                <span>
                    الموزع من التركة:
                    ${numberText(distributedMoney)} جنيه
                </span>

                <span dir="ltr">
                    | ${distributedPercent.toFixed(2)} %
                </span>

            </div>
        `;

        if (unassignedMoney > 0.01) {

            html += `
                <div style="
                    margin-top:10px;
                    padding:10px;
                    border:1px solid #B8860B;
                    border-radius:8px;
                    color:#B8860B;
                ">

                    <b>تنبيه:</b>

                    يوجد مبلغ غير موزع قدره
                    ${numberText(unassignedMoney)}
                    جنيه

                    (${(100 - distributedPercent).toFixed(2)}%).

                    لم نضفه تلقائيًا إلى الزوج أو الزوجة؛
                    لأن ذلك يتوقف على وجود بقية الورثة
                    وذوي الأرحام وأحكام المسألة.

                </div>
            `;

        } else {

            html += `
                <div class="result-row"
                     style="padding:8px 0;font-weight:bold;">

                    إجمالي التركة:
                    ${numberText(estate)}
                    جنيه | 100 %

                </div>
            `;
        }

        // ==========================================
        // 30- التنبيه الشرعي
        // ==========================================

        html += `
            <div style="
                margin-top:12px;
                color:#999;
                font-size:13px;
                line-height:1.8;
            ">

                هذه نتيجة آلية للورثة والدرجات الموجودة
                في الحاسبة فقط.

                لا تشمل كل صور المواريث أو الوصية الواجبة
                أو موانع الإرث أو الحمل أو المفقود
                أو ذوي الأرحام بالتفصيل.

                المسائل المركبة تُراجع مع متخصص
                في علم الفرائض.

            </div>
        `;

        // ==========================================
        // 31- إظهار النتيجة
        // ==========================================

        resultContent.innerHTML = html;

        resultBox.style.display = 'block';

    };

})();























// ==============================================
// حاسبة الزكاة الشاملة - النسخة المحسّنة
// الحفاظ على أسماء الدوال الأساسية والتوافق مع HTML
// ==============================================

// الأسعار بالجنيه المصري لكل جرام
let currentGoldPrice24 = 0;
let currentSilverPrice = 0;

// لتفعيل API موثوق، ضع رابطه هنا.
// يجب أن يعيد JSON بالشكل التالي:
// { "gold24_egp_gram": 7000, "silver_egp_gram": 100 }
window.ZAKAT_PRICE_API_URL = '';


// ==============================================
// أدوات مساعدة
// ==============================================

function zakatNumber(id) {
    const el = document.getElementById(id);
    if (!el) return NaN;

    const value = el.value.trim();
    if (value === '') return 0;

    const number = Number(value);
    if (!Number.isFinite(number) || number < 0) return NaN;

    return number;
}

function zakatInteger(id) {
    const value = zakatNumber(id);
    if (!Number.isInteger(value)) return NaN;
    return value;
}

function zakatValid(ids) {
    for (const id of ids) {
        const value = zakatNumber(id);
        if (!Number.isFinite(value)) {
            alert('من فضلك أدخل قيمة صحيحة غير سالبة في جميع الحقول.');
            document.getElementById(id)?.focus();
            return false;
        }
    }
    return true;
}

function zakatMoney(value) {
    return Number(value).toLocaleString('ar-EG', {
        maximumFractionDigits: 2
    });
}

function zakatPriceValid(price) {
    if (!Number.isFinite(price) || price <= 0) {
        alert('من فضلك أدخل سعر الجرام الصحيح بالجنيه المصري.');
        return false;
    }
    return true;
}

function zakatHawlCheckbox(id) {
    return document.getElementById(id)?.checked === true;
}


// ==============================================
// جلب الأسعار
// ==============================================

async function loadZakatPrices() {
    const apiUrl = window.ZAKAT_PRICE_API_URL;

    if (!apiUrl) return;

    try {
        const response = await fetch(apiUrl);

        if (!response.ok) {
            throw new Error('تعذر جلب الأسعار');
        }

        const data = await response.json();

        const gold = Number(data.gold24_egp_gram);
        const silver = Number(data.silver_egp_gram);

        if (Number.isFinite(gold) && gold > 0) {
            currentGoldPrice24 = gold;
        }

        if (Number.isFinite(silver) && silver > 0) {
            currentSilverPrice = silver;
        }

    } catch (error) {
        console.warn('تعذر تحديث أسعار المعادن:', error);
    }
}


// ==============================================
// التهيئة
// ==============================================

window.addEventListener('load', async () => {
    await loadZakatPrices();
    window.showWelcomeMessage();
});


// ==============================================
// رسالة الترحيب
// ==============================================

window.showWelcomeMessage = function () {
    document.querySelectorAll('.zakat-types button')
        .forEach(button => button.classList.remove('active'));

    const container = document.getElementById('zakat-form-container');
    const result = document.getElementById('zakat-result');

    if (container) {
        container.innerHTML = `
            <div style="text-align:center; color:#666;">
                <div style="font-size:50px; margin-bottom:10px;">🕋</div>
                <h3 style="margin-bottom:10px; color:#333;">
                    مرحباً بك في حاسبة الزكاة الشاملة
                </h3>
                <p style="font-size:14px;">
                    يرجى اختيار نوع الزكاة المراد حسابها من الأزرار أعلاه لبدء الحساب.
                </p>
            </div>
        `;
    }

    result?.classList.remove('show');
};


// ==============================================
// عرض النماذج
// ==============================================

window.showZakatForm = function (type, clickedButton) {

    document.querySelectorAll('.zakat-types button')
        .forEach(button => button.classList.remove('active'));

    if (clickedButton) {
        clickedButton.classList.add('active');
    }

    let html = '';

    if (type === 'gold') {
        html = `
            <div class="form-group">
                <label>سعر جرام الذهب عيار 24 بالجنيه</label>
                <input type="number" min="0" step="any"
                    id="z-gold-price24" value="${currentGoldPrice24}">
            </div>

            <div class="form-group">
                <label>وزن الذهب عيار 24 (جرام)</label>
                <input type="number" min="0" step="any"
                    id="z-gold-g24" value="0">
            </div>

            <div class="form-group">
                <label>وزن الذهب عيار 21 (جرام)</label>
                <input type="number" min="0" step="any"
                    id="z-gold-g21" value="0">
            </div>

            <div class="form-group">
                <label>وزن الذهب عيار 18 (جرام)</label>
                <input type="number" min="0" step="any"
                    id="z-gold-g18" value="0">
            </div>

            <div class="form-group">
                <label>
                    <input type="checkbox" id="z-gold-ornament">
                    هل الذهب حليٌّ مستعمل للزينة؟ (اختيار قول الجمهور بعدم وجوب الزكاة فيه)
                </label>
            </div>

            <div class="form-group">
                <label>
                    <input type="checkbox" id="z-gold-hawl">
                    مرّ حول قمري كامل على امتلاك الذهب أو الفضة؟
                </label>
            </div>

            <hr>

            <div class="form-group">
                <label>سعر جرام الفضة النقية بالجنيه</label>
                <input type="number" min="0" step="any"
                    id="z-silver-price" value="${currentSilverPrice}">
            </div>

            <div class="form-group">
                <label>وزن الفضة المملوكة (جرام)</label>
                <input type="number" min="0" step="any"
                    id="z-silver-weight" value="0">
            </div>

            <button type="button" class="zakat-calc-btn"
                onclick="window.calcZakatMetals()">
                احسب زكاة المعادن
            </button>
        `;
    }

    if (type === 'money') {
        html = `
            <div class="form-group">
                <label>سعر جرام الذهب عيار 24 اليوم</label>
                <input type="number" min="0" step="any"
                    id="z-money-gold-price" value="${currentGoldPrice24}">
            </div>

            <div class="form-group">
                <label>إجمالي الأموال النقدية والمدخرات</label>
                <input type="number" min="0" step="any"
                    id="z-money-cash" value="0">
            </div>

            <div class="form-group">
                <label>ديون لك مرجوة السداد</label>
                <input type="number" min="0" step="any"
                    id="z-money-debtsFor" value="0">
            </div>

            <div class="form-group">
                <label>الديون الحالة عليك والواجب خصمها</label>
                <input type="number" min="0" step="any"
                    id="z-money-debtsOn" value="0">
            </div>

            <div class="form-group">
                <label>
                    <input type="checkbox" id="z-money-hawl">
                    مرّ حول قمري كامل على بلوغ المال النصاب؟
                </label>
            </div>

            <button type="button" class="zakat-calc-btn"
                onclick="window.calcZakatMoney()">
                احسب زكاة المال
            </button>
        `;
    }

    if (type === 'stocks') {
        html = `
            <div class="form-group">
                <label>سعر جرام الذهب عيار 24</label>
                <input type="number" min="0" step="any"
                    id="z-stocks-gold-price" value="${currentGoldPrice24}">
            </div>

            <div class="form-group">
                <label>نوع الاستثمار</label>
                <select id="z-stocks-purpose"
                    onchange="window.toggleStocksFields()">
                    <option value="trade">أسهم بغرض المضاربة وإعادة البيع</option>
                    <option value="invest">استثمار طويل الأجل</option>
                </select>
            </div>

            <div class="form-group">
                <label>القيمة السوقية الحالية للأسهم</label>
                <input type="number" min="0" step="any"
                    id="z-stocks-value" value="0">
            </div>

            <div id="z-stocks-dividend-container" style="display:none;">

                <div class="form-group">
                    <label>
                        نسبة الأصول الزكوية من قيمة الأسهم حسب بيانات الشركة (%)
                    </label>
                    <input type="number" min="0" max="100" step="any"
                        id="z-stocks-ratio" value="0">
                </div>

                <div class="form-group">
                    <label>
                        الأرباح النقدية المقبوضة التي لا تزال مملوكة
                    </label>
                    <input type="number" min="0" step="any"
                        id="z-stocks-dividends" value="0">
                </div>

            </div>

            <div class="form-group">
                <label>
                    <input type="checkbox" id="z-stocks-hawl">
                    مرّ حول قمري كامل على الأموال الزكوية؟
                </label>
            </div>

            <button type="button" class="zakat-calc-btn"
                onclick="window.calcZakatStocks()">
                احسب زكاة الأسهم
            </button>
        `;
    }

    if (type === 'trade') {
        html = `
            <div class="form-group">
                <label>سعر جرام الذهب عيار 24</label>
                <input type="number" min="0" step="any"
                    id="z-trade-gold-price" value="${currentGoldPrice24}">
            </div>

            <div class="form-group">
                <label>القيمة السوقية للبضائع المعدة للبيع</label>
                <input type="number" min="0" step="any"
                    id="z-trade-stock" value="0">
            </div>

            <div class="form-group">
                <label>السيولة النقدية التجارية</label>
                <input type="number" min="0" step="any"
                    id="z-trade-cash" value="0">
            </div>

            <div class="form-group">
                <label>الديون المرجوة السداد لك</label>
                <input type="number" min="0" step="any"
                    id="z-trade-debtsFor" value="0">
            </div>

            <div class="form-group">
                <label>الديون الحالة والالتزامات المستحقة عليك</label>
                <input type="number" min="0" step="any"
                    id="z-trade-debtsOn" value="0">
            </div>

            <div class="form-group">
                <label>
                    <input type="checkbox" id="z-trade-hawl">
                    مرّ حول قمري كامل على بلوغ النصاب؟
                </label>
            </div>

            <button type="button" class="zakat-calc-btn"
                onclick="window.calcZakatTrade()">
                احسب زكاة التجارة
            </button>
        `;
    }

    if (type === 'crops' || type === 'livestock') {
        window.loadLegacyForms(type);
        return;
    }

    const container = document.getElementById('zakat-form-container');

    if (container) container.innerHTML = html;

    document.getElementById('zakat-result')?.classList.remove('show');
};


// ==============================================
// إظهار حقول الأسهم
// ==============================================

window.toggleStocksFields = function () {
    const purpose = document.getElementById('z-stocks-purpose')?.value;

    const container = document.getElementById('z-stocks-dividend-container');

    if (container) {
        container.style.display = purpose === 'invest' ? 'block' : 'none';
    }
};


// ==============================================
// زكاة الذهب والفضة
// ==============================================

window.calcZakatMetals = function () {

    const ids = [
        'z-gold-price24',
        'z-gold-g24',
        'z-gold-g21',
        'z-gold-g18',
        'z-silver-price',
        'z-silver-weight'
    ];

    if (!zakatValid(ids)) return;

    const p24 = zakatNumber('z-gold-price24');
    const pSilver = zakatNumber('z-silver-price');

    const g24 = zakatNumber('z-gold-g24');
    const g21 = zakatNumber('z-gold-g21');
    const g18 = zakatNumber('z-gold-g18');

    const silverWeight = zakatNumber('z-silver-weight');

    const isOrnament =
        document.getElementById('z-gold-ornament')?.checked;

    const hawl = zakatHawlCheckbox('z-gold-hawl');

    const totalGold24 =
        g24 + (g21 * 21 / 24) + (g18 * 18 / 24);

    let output = '';
    let goldIncluded = !isOrnament;

    if (totalGold24 > 0 && goldIncluded) {

        if (!zakatPriceValid(p24)) return;

        if (!hawl) {
            output += `
                <p>لم يتم تأكيد مرور الحول القمري على الذهب؛
                لذلك لم نحسب الزكاة الواجبة عليه.</p><br>
            `;
        } else if (totalGold24 >= 85) {

            const goldValue = totalGold24 * p24;
            const zakat = goldValue * 0.025;

            output += `
                <b>الذهب بعد تحويل العيارات إلى عيار 24:</b>
                ${totalGold24.toFixed(2)} جرام<br>

                <b>قيمة الذهب:</b> ${zakatMoney(goldValue)} جنيه<br>

                <b>نصاب الذهب:</b> 85 جرامًا من الذهب الخالص<br>

                <b>الزكاة النقدية:</b>
                ${zakatMoney(zakat)} جنيه<br>

                <b>الزكاة العينية:</b>
                ${(totalGold24 * 0.025).toFixed(2)} جرام عيار 24
                <br><br>
            `;
        } else {
            output += `
                الذهب: ${totalGold24.toFixed(2)} جرام عيار 24.
                لم يبلغ النصاب المستقل البالغ 85 جرامًا.
                <br><br>
            `;
        }
    }

    if (isOrnament && totalGold24 > 0) {
        output += `
            <div style="background:#fff3cd;color:#856404;padding:10px;border-radius:5px;margin-bottom:15px;">
                تم استبعاد حليّ الزينة المستعملة بناءً على قول جمهور الفقهاء.
                وهناك قول فقهي آخر بوجوب الزكاة فيها؛ لذلك ينبغي مراعاة
                المذهب أو الفتوى التي تتبعها.
            </div>
        `;
    }

    if (silverWeight > 0) {

        if (!zakatPriceValid(pSilver)) return;

        if (!hawl) {
            output += `
                لم يتم تأكيد مرور الحول القمري على الفضة؛
                لذلك لم نحسب الزكاة الواجبة عليها.
            `;
        } else if (silverWeight >= 595) {

            const silverValue = silverWeight * pSilver;
            const zakat = silverValue * 0.025;

            output += `
                <b>الفضة:</b> ${silverWeight} جرام<br>

                <b>قيمة الفضة:</b> ${zakatMoney(silverValue)} جنيه<br>

                <b>النصاب:</b> 595 جرامًا تقريبًا<br>

                <b>الزكاة النقدية:</b> ${zakatMoney(zakat)} جنيه<br>

                <b>الزكاة العينية:</b>
                ${(silverWeight * 0.025).toFixed(2)} جرام فضة
            `;
        } else {
            output += `
                الفضة: ${silverWeight} جرام.
                لم تبلغ النصاب المستقل البالغ 595 جرامًا.
            `;
        }
    }

    if (!output) {
        output = 'من فضلك أدخل أوزان الذهب أو الفضة أولاً.';
    }

    window.showZakatResult(output);
};


// ==============================================
// زكاة المال
// ==============================================

window.calcZakatMoney = function () {

    const ids = [
        'z-money-gold-price',
        'z-money-cash',
        'z-money-debtsFor',
        'z-money-debtsOn'
    ];

    if (!zakatValid(ids)) return;

    const goldPrice = zakatNumber('z-money-gold-price');

    if (!zakatPriceValid(goldPrice)) return;

    const cash = zakatNumber('z-money-cash');
    const debtsFor = zakatNumber('z-money-debtsFor');
    const debtsOn = zakatNumber('z-money-debtsOn');

    const netMoney = Math.max(0, cash + debtsFor - debtsOn);
    const nisab = goldPrice * 85;

    if (!zakatHawlCheckbox('z-money-hawl')) {
        window.showZakatResult(`
            <b>صافي المال:</b> ${zakatMoney(netMoney)} جنيه<br>
            <b>النصاب التقريبي:</b> ${zakatMoney(nisab)} جنيه<br>
            <b style="color:#ff4444">
                لم يتم تأكيد مرور الحول القمري؛
                لذلك لا يمكن تأكيد وجوب الزكاة.
            </b>
        `);
        return;
    }

    if (netMoney >= nisab) {

        const zakat = netMoney * 0.025;

        window.showZakatResult(`
            <b>صافي وعاء الزكاة:</b>
            ${zakatMoney(netMoney)} جنيه<br>

            <b>نصاب المال:</b>
            ${zakatMoney(nisab)} جنيه<br>

            <hr>

            <b style="color:#FFD700;font-size:25px">
                الزكاة الواجبة: ${zakatMoney(zakat)} جنيه
            </b>
        `);

    } else {

        window.showZakatResult(`
            <b>صافي المال:</b> ${zakatMoney(netMoney)} جنيه<br>

            <b>النصاب:</b> ${zakatMoney(nisab)} جنيه<br>

            <b style="color:#ff4444">
                المال لم يبلغ النصاب المحدد في هذه الحسبة.
            </b>
        `);
    }
};


// ==============================================
// زكاة الأسهم
// ==============================================

window.calcZakatStocks = function () {

    const purpose = document.getElementById('z-stocks-purpose')?.value;

    const ids = [
        'z-stocks-gold-price',
        'z-stocks-value'
    ];

    if (purpose === 'invest') {
        ids.push('z-stocks-ratio', 'z-stocks-dividends');
    }

    if (!zakatValid(ids)) return;

    const goldPrice = zakatNumber('z-stocks-gold-price');

    if (!zakatPriceValid(goldPrice)) return;

    const stocksValue = zakatNumber('z-stocks-value');
    const nisab = goldPrice * 85;

    if (!zakatHawlCheckbox('z-stocks-hawl')) {
        window.showZakatResult(`
            لم يتم تأكيد مرور الحول القمري على الأموال الزكوية.
            لا يمكن اعتماد مبلغ نهائي للزكاة.
        `);
        return;
    }

    let zakatableValue = 0;
    let explanation = '';

    if (purpose === 'trade') {

        zakatableValue = stocksValue;

        explanation = `
            الأسهم المشتراة بغرض التجارة وإعادة البيع:
            تم احتساب الزكاة على القيمة السوقية للمحفظة.
        `;

    } else {

        const ratio = zakatNumber('z-stocks-ratio');
        const dividends = zakatNumber('z-stocks-dividends');

        if (ratio > 100) {
            alert('النسبة لا يمكن أن تزيد على 100%.');
            return;
        }

        zakatableValue =
            (stocksValue * ratio / 100) + dividends;

        explanation = `
            تم الاعتماد على نسبة الأصول الزكوية التي أدخلتها
            وفق بيانات الشركة، مع إضافة الأرباح النقدية التي
            ما زالت مملوكة.
            لا تعتمد على نسبة تقديرية دون بيانات موثوقة للشركة.
        `;
    }

    if (zakatableValue >= nisab) {

        const zakat = zakatableValue * 0.025;

        window.showZakatResult(`
            <b>طريقة الحساب:</b><br>
            ${explanation}<br>

            <b>وعاء الزكاة:</b>
            ${zakatMoney(zakatableValue)} جنيه<br>

            <b>النصاب:</b>
            ${zakatMoney(nisab)} جنيه<br>

            <hr>

            <b style="color:#FFD700;font-size:25px">
                الزكاة المحسوبة: ${zakatMoney(zakat)} جنيه
            </b>
        `);

    } else {

        window.showZakatResult(`
            <b>وعاء الزكاة:</b>
            ${zakatMoney(zakatableValue)} جنيه<br>

            <b>النصاب:</b>
            ${zakatMoney(nisab)} جنيه<br>

            <b style="color:#ff4444">
                الوعاء لم يبلغ النصاب في هذه الحسبة.
            </b>
        `);
    }
};


// ==============================================
// زكاة عروض التجارة
// ==============================================

window.calcZakatTrade = function () {

    const ids = [
        'z-trade-gold-price',
        'z-trade-stock',
        'z-trade-cash',
        'z-trade-debtsFor',
        'z-trade-debtsOn'
    ];

    if (!zakatValid(ids)) return;

    const goldPrice = zakatNumber('z-trade-gold-price');

    if (!zakatPriceValid(goldPrice)) return;

    const stock = zakatNumber('z-trade-stock');
    const cash = zakatNumber('z-trade-cash');
    const debtsFor = zakatNumber('z-trade-debtsFor');
    const debtsOn = zakatNumber('z-trade-debtsOn');

    const totalTrade =
        Math.max(0, stock + cash + debtsFor - debtsOn);

    const nisab = goldPrice * 85;

    if (!zakatHawlCheckbox('z-trade-hawl')) {
        window.showZakatResult(`
            <b>وعاء التجارة:</b> ${zakatMoney(totalTrade)} جنيه<br>
            <b>النصاب:</b> ${zakatMoney(nisab)} جنيه<br>
            لم يتم تأكيد مرور الحول القمري؛
            لذلك لا يمكن تأكيد وجوب الزكاة.
        `);
        return;
    }

    if (totalTrade >= nisab) {

        const zakat = totalTrade * 0.025;

        window.showZakatResult(`
            <b>وعاء التجارة:</b>
            ${zakatMoney(totalTrade)} جنيه<br>

            <b>النصاب:</b>
            ${zakatMoney(nisab)} جنيه<br>

            <hr>

            <b style="color:#FFD700;font-size:25px">
                زكاة التجارة: ${zakatMoney(zakat)} جنيه
            </b>
        `);

    } else {

        window.showZakatResult(`
            وعاء التجارة: ${zakatMoney(totalTrade)} جنيه<br>
            النصاب: ${zakatMoney(nisab)} جنيه<br>
            <b style="color:#ff4444">
                لم يبلغ وعاء التجارة النصاب.
            </b>
        `);
    }
};


// ==============================================
// الزروع والثمار والأنعام
// ==============================================

window.loadLegacyForms = function (type) {

    let html = '';

    if (type === 'crops') {

        html = `
            <div class="form-group">
                <label>وزن المحصول الصافي بالكيلو جرام</label>
                <input type="number" min="0" step="any"
                    id="z-crop-weight" value="0">
            </div>

            <div class="form-group">
                <label>طريقة السقي</label>
                <select id="z-crop-irrigation">
                    <option value="0.1">
                        بماء المطر أو الأنهار - العشر 10%
                    </option>
                    <option value="0.05">
                        بآلات وتكلفة - نصف العشر 5%
                    </option>
                    <option value="0.075">
                        سقي مشترك - 7.5%
                    </option>
                </select>
            </div>

            <button type="button" class="zakat-calc-btn"
                onclick="window.calcZakatCrops()">
                احسب زكاة الزروع
            </button>
        `;
    }

    if (type === 'livestock') {

        html = `
            <div class="form-group">
                <label>نوع الأنعام</label>
                <select id="z-animal-type"
                    onchange="window.showZakatAnimal()">

                    <option value="">اختر النوع</option>
                    <option value="sheep">الغنم والماعز</option>
                    <option value="cows">البقر والجاموس</option>
                    <option value="camels">الإبل</option>
                </select>
            </div>

            <div id="z-animal-form"></div>
        `;
    }

    document.getElementById('zakat-form-container').innerHTML = html;
};


// ==============================================
// زكاة الزروع
// ==============================================

window.calcZakatCrops = function () {

    if (!zakatValid(['z-crop-weight'])) return;

    const weight = zakatNumber('z-crop-weight');

    const rate = Number(
        document.getElementById('z-crop-irrigation').value
    );

    // تقدير تقريبي للنصاب بالكيلو، يختلف تقديره باختلاف نوع المحصول.
    const nisabKg = 653;

    if (weight >= nisabKg) {

        const zakat = weight * rate;

        const rateText =
            rate === 0.1 ? 'العشر 10%' :
            rate === 0.05 ? 'نصف العشر 5%' :
            '7.5%';

        window.showZakatResult(`
            <b>وزن المحصول:</b> ${zakatMoney(weight)} كيلو<br>
            <b>النصاب التقريبي المستخدم:</b> ${nisabKg} كيلو<br>
            <b>نسبة الإخراج:</b> ${rateText}<br>

            <hr>

            <b style="color:#FFD700;font-size:25px">
                الزكاة الواجبة: ${zakatMoney(zakat)} كيلو
            </b>

            <p style="font-size:13px;margin-top:10px;">
                النصاب المذكور تقديري، ويتأثر بنوع المحصول
                وطريقة تقدير الوسق. لا تشمل هذه الحسبة كل أنواع
                المزروعات والثمار.
            </p>
        `);

    } else {

        window.showZakatResult(`
            وزن المحصول: ${zakatMoney(weight)} كيلو<br>
            النصاب التقريبي: ${nisabKg} كيلو<br>
            <b style="color:#ff4444">
                لم يبلغ المحصول النصاب المستخدم في هذه الحسبة.
            </b>
        `);
    }
};


// ==============================================
// عرض نموذج الأنعام
// ==============================================
window.showZakatAnimal = function () {
    const type = document.getElementById('z-animal-type')?.value;
    const container = document.getElementById('z-animal-form');

    if (!container) return;

    if (!type) {
        container.innerHTML = '';
        return;
    }

    let label = '';
    let id = '';

    if (type === 'sheep') {
        label = 'عدد الغنم والماعز';
        id = 'z-sheep-count';
    } else if (type === 'cows') {
        label = 'عدد البقر والجاموس';
        id = 'z-cows-count';
    } else if (type === 'camels') {
        label = 'عدد الإبل';
        id = 'z-camels-count';
    }

    container.innerHTML = `
        <div class="form-group">
            <label>${label}</label>
            <input type="number" min="0" step="1"
                id="${id}" value="0">
        </div>

        <div class="form-group">
            <label>طبيعة تربية الأنعام</label>
            <select id="z-animal-status"
                onchange="window.toggleAnimalStatus()">
                <option value="saima">سائمة ترعى من المباح غالب العام</option>
                <option value="fodder">معلوفة يُشترى لها العلف وليست للتجارة</option>
                <option value="trade">مُعدّة للبيع والتجارة</option>
            </select>
        </div>

        <div id="z-animal-trade-fields" style="display:none;">
            <div class="form-group">
                <label>القيمة السوقية الحالية لجميع الأنعام بالجنيه</label>
                <input type="number" min="0" step="any"
                    id="z-animal-market-value" value="0">
            </div>

            <div class="form-group">
                <label>الديون التجارية الحالة المستحقة عليك</label>
                <input type="number" min="0" step="any"
                    id="z-animal-debts" value="0">
            </div>

            <div class="form-group">
                <label>سعر جرام الذهب عيار 24 بالجنيه</label>
                <input type="number" min="0" step="any"
                    id="z-animal-gold-price" value="${currentGoldPrice24}">
            </div>
        </div>

        <div class="form-group">
            <label>
                <input type="checkbox" id="z-animal-hawl">
                مرّ حول قمري كامل على بلوغ النصاب؟
            </label>
        </div>

        <button type="button" class="zakat-calc-btn"
            onclick="window.calcZakatAnimals()">
            احسب زكاة الأنعام
        </button>
    `;
};


// ==============================================
// حساب زكاة الأنعام
// ==============================================

window.calcZakatAnimals = function () {
    const type = document.getElementById('z-animal-type')?.value;
    const status = document.getElementById('z-animal-status')?.value;

    const ids = {
        sheep: 'z-sheep-count',
        cows: 'z-cows-count',
        camels: 'z-camels-count'
    };

    const id = ids[type];

    if (!id || !status) return;

    const requiredIds = [id];

    if (status === 'trade') {
        requiredIds.push(
            'z-animal-market-value',
            'z-animal-debts',
            'z-animal-gold-price'
        );
    }

    if (!zakatValid(requiredIds)) return;

    const count = zakatInteger(id);

    if (!Number.isFinite(count)) {
        alert('أدخل عددًا صحيحًا من الأنعام.');
        return;
    }

    if (count === 0) {
        window.showZakatResult('لم يتم إدخال أي أنعام.');
        return;
    }

    // الحالة الأولى: الأنعام المعدة للبيع والتجارة
    if (status === 'trade') {
        const marketValue = zakatNumber('z-animal-market-value');
        const debts = zakatNumber('z-animal-debts');
        const goldPrice = zakatNumber('z-animal-gold-price');

        if (!zakatPriceValid(goldPrice)) return;

        const netValue = Math.max(0, marketValue - debts);
        const nisab = goldPrice * 85;

        if (!document.getElementById('z-animal-hawl')?.checked) {
            window.showZakatResult(`
                <b>القيمة السوقية للأنعام:</b>
                ${zakatMoney(marketValue)} جنيه<br>
                <b>صافي الوعاء بعد خصم الديون:</b>
                ${zakatMoney(netValue)} جنيه<br>
                <b>النصاب التقريبي:</b>
                ${zakatMoney(nisab)} جنيه<br>
                لم يتم تأكيد مرور الحول القمري.
            `);
            return;
        }

        if (netValue >= nisab) {
            const zakat = netValue * 0.025;

            window.showZakatResult(`
                <b>نوع الزكاة:</b> زكاة الأنعام<br>
                <b>عدد الأنعام:</b> ${zakatMoney(count)}<br>
                <b>القيمة السوقية:</b>
                ${zakatMoney(marketValue)} جنيه<br>
                <b>الديون المخصومة:</b>
                ${zakatMoney(debts)} جنيه<br>
                <b>صافي وعاء الزكاة:</b>
                ${zakatMoney(netValue)} جنيه<br>
                <b>النصاب التقريبي:</b>
                ${zakatMoney(nisab)} جنيه<br>
                <hr>
                <b style="color:#FFD700;font-size:25px">
                    الزكاة المحسوبة:
                    ${zakatMoney(zakat)} جنيه
                </b>
                <p style="font-size:13px;margin-top:10px;">
                    حُسبت الأنعام باعتبارها بضاعة معدّة للبيع،
                    وليس باعتبارها من الأنعام السائمة.
                    راجع تقدير الديون والوعاء وفق الفتوى التي تتبعها.
                </p>
            `);
        } else {
            window.showZakatResult(`
                <b>صافي وعاء الزكاة:</b>
                ${zakatMoney(netValue)} جنيه<br>
                <b>النصاب:</b> ${zakatMoney(nisab)} جنيه<br>
                لم يبلغ الوعاء النصاب في هذه الحسبة.
            `);
        }

        return;
    }

   
if (status === 'fodder') {
    window.showZakatResult(`
        <b>نوع الزكاة:</b> زكاة الأنعام<br>
        <b>عدد الأنعام:</b> ${zakatMoney(count)}<br>
        <b>حالة الأنعام:</b> معلوفة وليست معدة للتجارة<br>

        <hr>

        <b style="color:#FFD700;font-size:23px;">
            لا تجب الزكاة عليها
        </b>

        <p style="font-size:13px;margin-top:10px;">
            لأنها أنعام معلوفة وليست سائمة ولا معدة للتجارة،
            وذلك وفق قول جمهور الفقهاء.
        </p>
    `);
    return;
}

    // الحالة الثالثة: الأنعام السائمة
    if (!document.getElementById('z-animal-hawl')?.checked) {
        window.showZakatResult(`
            لم يتم تأكيد مرور الحول القمري؛
            لذلك لا يمكن تأكيد وجوب زكاة الأنعام.
        `);
        return;
    }

    if (type === 'sheep') {
        window.calcZakatSheep(count);
    } else if (type === 'cows') {
        window.calcZakatCows(count);
    } else if (type === 'camels') {
        window.calcZakatCamels(count);
    }
};
window.toggleAnimalStatus = function () {
    const status = document.getElementById('z-animal-status')?.value;
    const tradeFields = document.getElementById('z-animal-trade-fields');

    if (tradeFields) {
        tradeFields.style.display =
            status === 'trade' ? 'block' : 'none';
    }
};






function validateAnimalCount(c) {
    if (!Number.isInteger(c) || c < 0) {
        alert('من فضلك أدخل عددًا صحيحًا وغير سالب.');
        return false;
    }
    return true;
}



window.calcZakatSheep = function (providedCount) {
    const c = providedCount ?? zakatInteger('z-sheep-count');

    if (!validateAnimalCount(c)) return;

    let result = 'لا زكاة فيها';

    if (c >= 40 && c <= 120) {
        result = 'شاة واحدة';
    } else if (c <= 200 && c >= 121) {
        result = 'شاتان';
    } else if (c >= 201 && c <= 399) {
        result = 'ثلاث شياه';
    } else if (c >= 400) {
        result = `${Math.floor(c / 100)} شياه`;
    }

    window.showZakatResult(`
        <b>نوع الزكاة:</b> زكاة الأنعام<br>
        <b>عدد الغنم والماعز:</b> ${c}<br>
        <b style="color:#FFD700;font-size:24px">
            الزكاة الواجبة: ${result}
        </b>
    `);
};



window.calcZakatCows = function (providedCount) {
    const c = providedCount ?? zakatInteger('z-cows-count');

    if (!validateAnimalCount(c)) return;

    if (c < 30) {
        window.showZakatResult(`
            <b>عدد البقر والجاموس:</b> ${c}<br>
            لا زكاة فيها لعدم بلوغ النصاب.
        `);
        return;
    }

    let best = null;

    // البحث عن أفضل تركيبة من التبيع والمسنة
    for (let musinna = 0; musinna <= Math.floor(c / 40); musinna++) {
        for (let tabaa = 0; tabaa <= Math.floor(c / 30); tabaa++) {

            const covered = (musinna * 40) + (tabaa * 30);
            const remainder = c - covered;

           if (covered === 0 || remainder < 0 || remainder >= 30) continue;

            const total = musinna + tabaa;

            if (
                !best ||
                covered > best.covered ||
                (covered === best.covered && total < best.total)
            ) {
                best = {
                    musinna,
                    tabaa,
                    covered,
                    total
                };
            }
        }
    }

    if (!best) {
        window.showZakatResult('تعذر تحديد الزكاة لهذا العدد، يرجى مراجعة مختص.');
        return;
    }

    const parts = [];

    if (best.tabaa > 0) {
        parts.push(`${best.tabaa} تبيع (أتم سنة)`);
    }

    if (best.musinna > 0) {
        parts.push(`${best.musinna} مسنة (أتمت سنتين)`);
    }

    window.showZakatResult(`
        <b>نوع الزكاة:</b> زكاة الأنعام<br>
        <b>عدد البقر والجاموس:</b> ${c}<br>
        <b style="color:#FFD700;font-size:24px">
            الزكاة الواجبة: ${parts.join(' و ')}
        </b>
        <p style="font-size:13px;margin-top:10px;">
            تم الحساب وفق قاعدة الثلاثين والأربعين.
        </p>
    `);
};



window.calcZakatCamels = function (providedCount) {
    const c = providedCount ?? zakatInteger('z-camels-count');

    if (!validateAnimalCount(c)) return;

    let result = '';

    if (c < 5) {
        result = 'لا زكاة فيها';
    } else if (c <= 9) {
        result = 'شاة واحدة';
    } else if (c <= 14) {
        result = 'شاتان';
    } else if (c <= 19) {
        result = 'ثلاث شياه';
    } else if (c <= 24) {
        result = 'أربع شياه';
    } else if (c <= 35) {
        result = 'بنت مخاض';
    } else if (c <= 45) {
        result = 'بنت لبون';
    } else if (c <= 60) {
        result = 'حقة';
    } else if (c <= 75) {
        result = 'جذعة';
    } else if (c <= 90) {
        result = 'بنتا لبون';
    } else if (c <= 120) {
        result = 'حقتان';
    } else {
        // بعد 120: في كل 40 بنت لبون، وفي كل 50 حقة
        let best = null;

        for (let laban = 0; laban <= Math.floor(c / 40); laban++) {
            for (let hiqqa = 0; hiqqa <= Math.floor(c / 50); hiqqa++) {

                const covered = (laban * 40) + (hiqqa * 50);
                const remainder = c - covered;

               if (covered === 0 || remainder < 0 || remainder >= 40) continue;

                const total = laban + hiqqa;

                if (
                    !best ||
                    covered > best.covered ||
                    (covered === best.covered && total < best.total)
                ) {
                    best = {
                        laban,
                        hiqqa,
                        covered,
                        total
                    };
                }
            }
        }

        if (!best) {
            window.showZakatResult('تعذر تحديد زكاة هذا العدد، يرجى مراجعة مختص.');
            return;
        }

        const parts = [];

        if (best.laban > 0) {
            parts.push(`${best.laban} بنت لبون`);
        }

        if (best.hiqqa > 0) {
            parts.push(`${best.hiqqa} حقة`);
        }

        result = parts.join(' و ');
    }

    window.showZakatResult(`
        <b>نوع الزكاة:</b> زكاة الأنعام<br>
        <b>عدد الإبل:</b> ${c}<br>
        <b style="color:#FFD700;font-size:24px">
            الزكاة الواجبة: ${result}
        </b>
    `);
};





window.showZakatResult = function (html) {

    const resDiv = document.getElementById('zakat-result');
    const textDiv = document.getElementById('zakat-result-text');

    if (!resDiv || !textDiv) {
        console.error('تعذر العثور على عناصر عرض النتيجة.');
        return;
    }

    textDiv.innerHTML = html;

    resDiv.classList.add('show');

    resDiv.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest'
    });
};

// ==============================================
// إصلاح التوافق مع HTML حاسبة الزكاة
// ==============================================

// إظهار رسالة الترحيب
window.showWelcomeMessage = function () {

    document.querySelectorAll('.zakat-types button')
        .forEach(button => button.classList.remove('active'));

    const container = document.getElementById('zakat-form-container');
    const result = document.getElementById('zakat-result');
    const resultText = document.getElementById('zakat-result-text');

    if (container) {
        container.innerHTML = `
            <div style="text-align:center;color:#666;padding:20px;">
                <div style="font-size:50px;margin-bottom:10px;">🕋</div>
                <h3 style="margin-bottom:10px;color:#333;">
                    مرحباً بك في حاسبة الزكاة الشاملة
                </h3>
                <p style="font-size:14px;">
                    اختر نوع الزكاة من الأزرار أعلاه لبدء الحساب.
                </p>
            </div>
        `;
    }

    if (resultText) resultText.innerHTML = '';

    if (result) result.classList.remove('show');
};


// تصحيح تفعيل الزر المضغوط
const originalShowZakatForm = window.showZakatForm;

window.showZakatForm = function (type, clickedButton) {

    document.querySelectorAll('.zakat-types button')
        .forEach(button => button.classList.remove('active'));

    if (clickedButton) {
        clickedButton.classList.add('active');
    }

    const result = document.getElementById('zakat-result');

    if (result) result.classList.remove('show');

    if (typeof originalShowZakatForm === 'function') {
        originalShowZakatForm(type, clickedButton);
    }
};


// حساب جديد والعودة لاختيار نوع الزكاة
window.resetZakat = function () {

    const result = document.getElementById('zakat-result');
    const resultText = document.getElementById('zakat-result-text');

    if (result) {
        result.classList.remove('show');
    }

    if (resultText) {
        resultText.innerHTML = '';
    }

    window.showWelcomeMessage();

    document.querySelector('.zakat-types')?.scrollIntoView({
        behavior: 'smooth',
        block: 'center'
    });
};


// توافق مع الاسم السابق للدالة
window.resetZakatCalculator = window.resetZakat;


// عرض النتيجة دون إنشاء زر حساب جديد إضافي
window.showZakatResult = function (html) {

    const result = document.getElementById('zakat-result');
    const resultText = document.getElementById('zakat-result-text');

    if (!result || !resultText) {
        console.error('تعذر العثور على عناصر نتيجة حاسبة الزكاة.');
        return;
    }

    resultText.innerHTML = html;

    result.classList.add('show');

    result.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest'
    });
};


function zakatMoney(value) {
    return new Intl.NumberFormat('en-US', {
        useGrouping: true,
        maximumFractionDigits: 2
    }).format(Number(value) || 0);
}







document.addEventListener("DOMContentLoaded", function() {

    // ==========================================
    // 1. جلب العناصر والتهيئة الأساسية من الهيكل
    // ==========================================
    const countDisplay = document.getElementById("count");
    const tasbihBtn = document.getElementById("tasbihBtn"); // نص الذكر العلوي الرئيسي
    const resetBtn = document.getElementById("resetBtn"); 
    const progressCircle = document.getElementById("progressCircle");
    
    // عناصر كارد الذكر المفضل المنفصل
    const customFavCard = document.getElementById("custom-fav-card");
    const mainZekrCard = document.getElementById("main-zekr-card");
    const favCountDisplay = document.getElementById("fav-count");
    const favTasbihBtn = document.getElementById("favTasbihBtn"); // نص الذكر العلوي المفضل
    const favProgressCircle = document.getElementById("favProgressCircle");
    const favResetBtn = document.getElementById("favResetBtn");
    const backToMainBtn = document.getElementById("backToMainBtn");
    
    // عناصر نظام الحفظ والتحكم بالأزرار المفضلة
    const addZekrBtn = document.getElementById("addZekrBtn");
    const favZekrBtn = document.getElementById("favZekrBtn");
    const favZone = document.getElementById("my-favorites-buttons-zone");

    // عناصر أزرار المشاركة الجديدة المضافة
    const shareMainZekrBtn = document.getElementById("shareMainZekrBtn");
    const shareFavZekrBtn = document.getElementById("shareFavZekrBtn");

    if (!countDisplay) return;

    // مصفوفة الأذكار الأساسية ومحيط الدائرة
    const adhkar = ["سبحان الله", "الحمد لله", "الله أكبر", "أستغفر الله"];
    const circumference = 2 * Math.PI * 60; 

    if(progressCircle) progressCircle.style.strokeDasharray = circumference;
    if(favProgressCircle) favProgressCircle.style.strokeDasharray = circumference;

    // استدعاء البيانات والتحميل من ذاكرة المتصفح المحلية
    let currentIndex = parseInt(localStorage.getItem("dhikrIndex")) || 0;
    let currentCount = parseInt(localStorage.getItem("dhikrCount")) || 0;
    
    let favCount = 0;
    let favMax = 33;
    let isListOpen = false;
    
    // جلب قاعدة بيانات الأذكار المفضلة المعتمدة
    let userAzkarList = JSON.parse(localStorage.getItem("my_premium_azkar_db")) || [];

    // صوت تك خفيف الأصلي
    const clickSound = new Audio("data:audio/wav;base64,UklGRl9vT19XQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YU...");
    clickSound.volume = 0.3;

    // دالات التحديث البصري للدوائر
    function updateDisplay() {
        countDisplay.textContent = currentCount;
        tasbihBtn.textContent = adhkar[currentIndex];

        const progress = currentCount / 33;
        const offset = circumference - (progress * circumference);
        if(progressCircle) progressCircle.style.strokeDashoffset = offset;
    }

    function updateFavRing() {
        if (favProgressCircle) {
            const offset = circumference - (favCount % favMax / favMax) * circumference;
            favProgressCircle.style.strokeDashoffset = offset;
        }
    }

    // دالة الاهتزاز التفاعلية للأجهزة المحمولة لإضافة لمسة واقعية للمسبحة
    function triggerVibration(ms) {
        if (navigator.vibrate) {
            navigator.vibrate(ms);
        }
    }

    // دالة مشاركة الأذكار الحية والمخصصة (المحمية والمعدلة لمنع الانهيار)
    function shareText(text, limitInfo = "") {
        const shareMessage = `🌸 ذكر ودعاء مستجاب: (${text}) ${limitInfo}\n📱 شاركني الأجر وعطر فمك بذكر الله عبر منصة الأثر الرقمية:\n🌐 `;
        
        // فحص أمني: إذا كان الملف يعمل محلياً من الجهاز (file://) لا تستدعي نظام المشاركة لمنع الانهيار وانسخ فوراً
        if (window.location.protocol === 'file:') {
            navigator.clipboard.writeText(shareMessage).then(() => {
                alert("⚠️ تم نسخ نص الذكر ورابط المنصة بنجاح إلى الحافظة لمشاركتها يدوياً! 📋✨");
            }).catch(() => {
                alert("عذراً، حدث خطأ أثناء نسخ النص.");
            });
            return; // إنهاء الدالة هنا لحماية الصفحة من الانهيار المحلى
        }

        // إذا كان الموقع مرفوعاً أونلاين يعمل نظام المشاركة الطبيعي
        if (navigator.share) {
            navigator.share({
                title: 'منصة الأثر الرقمية',
                text: shareMessage,
                url: 'https://elathar.info'
            }).catch(() => {});
        } else {
            navigator.clipboard.writeText(shareMessage).then(() => {
                alert("تم نسخ نص الذكر ورابط المنصة بنجاح لمشاركتها مع أصدقائك! 📋✨");
            }).catch(() => {
                alert("عذراً، متصفحك لا يدعم مشاركة الروابط تلقائياً.");
            });
        }
    }

    updateDisplay();

    // دالة الضغط المشتركة للتسبيح الرئيسي (تعمل عند الضغط على النص العلوي أو الدائرة)
    function handleMainTasbih() {
        currentCount++;

        clickSound.currentTime = 0;
        clickSound.play().catch(() => {});
        triggerVibration(40); // اهتزاز خفيف جداً عند كل تسبيحة

        // تأثير تكبير وتصغير رقم العداد بشكل أنيق
        countDisplay.style.transform = "translate(-50%, -50%) scale(1.2)";
        setTimeout(() => countDisplay.style.transform = "translate(-50%, -50%) scale(1)", 120);

        if (currentCount >= 33) {
            currentCount = 0;
            currentIndex++;
            triggerVibration(); // نبضة اهتزاز مزدوجة عند اكتمال الـ 33
            
            if (currentIndex >= adhkar.length) {
                currentIndex = 0;
                if (typeof confetti === 'function') {
                    confetti({ particleCount: 80, spread: 50, origin: { y: 0.6 } });
                }
                alert("أكملت 99 تسبيحة 🎉 تقبل الله منا ومنكم صالح الأعمال");
            }
        }

        localStorage.setItem("dhikrCount", currentCount);
        localStorage.setItem("dhikrIndex", currentIndex);
        updateDisplay();
    }

    // ربط الحدث بنص الذكر العلوي الرئيسي
    tasbihBtn.onclick = function(e) {
        if(e) e.preventDefault();
        handleMainTasbih();
    }

    // ربط حدث المشاركة للذكر الرئيسي الحالي
    if (shareMainZekrBtn) {
        shareMainZekrBtn.onclick = function(e) {
            if(e) e.preventDefault();
            shareText(adhkar[currentIndex], "بعدد 33 مرة");
        }
    }
    // ==========================================
    // 4. نظام إضافة الأذكار وحفظها مخفية (قواعد البيانات)
    // ==========================================
    addZekrBtn.onclick = function(e) {
        if(e) { e.preventDefault(); e.stopPropagation(); } 
        
        const textInput = prompt("أدخل نص الذكر المخصص الشريف:");
        if (!textInput || textInput.trim() === "") return;

        const limitInput = prompt("أدخل عدد التكرارات المطلوبة لهذا الذكر:", "33");
        if (limitInput === null) return; 
        
        const parsedLimit = parseInt(limitInput);
        if (isNaN(parsedLimit) || parsedLimit <= 0) {
            alert("يرجى إدخال رقم تكرار صحيح.");
            return;
        }

        const confirmSave = confirm(`هل تود حفظ ذكر (${textInput.trim()}) بعدد ${parsedLimit} مرة في قائمة أذكارك المفضلة؟`);
        
        if (confirmSave) {
            userAzkarList = JSON.parse(localStorage.getItem("my_premium_azkar_db")) || [];
            
            const zekrObj = { id: Date.now(), text: textInput.trim(), limit: parsedLimit };
            userAzkarList.push(zekrObj);
            localStorage.setItem("my_premium_azkar_db", JSON.stringify(userAzkarList));

            alert("تم الحفظ بنجاح بداخل قائمة أذكارك المفضلة.");
        } else {
            alert("تم إلغاء عملية الحفظ.");
        }
        
        if (favZone) {
            favZone.classList.add('fav-zone-hidden');
        }
        isListOpen = false;
    }

    // دالة بناء وتوليد أزرار الأذكار المضافة
    favZekrBtn.onclick = function(e) {
        if(e) { e.preventDefault(); e.stopPropagation(); }
        if (!favZone) return;
        
        if (isListOpen) {
            favZone.classList.add('fav-zone-hidden');
            isListOpen = false;
        } else {
            favZone.innerHTML = '';
            userAzkarList = JSON.parse(localStorage.getItem("my_premium_azkar_db")) || [];

            if (userAzkarList.length === 0) {
                favZone.innerHTML = `<p style="color: #4a5160; font-size: 13px; text-align: center; margin: 5px 0;">لم تقم بإضافة أذكار بعد.</p>`;
            } else {
                userAzkarList.forEach(item => {
                    const btn = document.createElement('button');
                    btn.className = 'custom-added-zekr-btn';
                    btn.innerHTML = `<span>${item.text}</span> <span class="zekr-badge-count">${item.limit} مرة</span>`;
                    
                    btn.onclick = function(ev) {
                        if(ev) { ev.preventDefault(); ev.stopPropagation(); }
                        favCount = 0;
                        favMax = item.limit;
                        document.getElementById('fav-card-title').innerText = "اجعل قلبك مع الله";
                        favTasbihBtn.textContent = item.text; // إسناد النص المختار للأعلى
                        favCountDisplay.textContent = favCount;
                        updateFavRing();

                        if(mainZekrCard) mainZekrCard.classList.add('fav-card-hidden');
                        if(customFavCard) customFavCard.classList.remove('fav-card-hidden');
                        favZone.classList.add('fav-zone-hidden');
                        isListOpen = false;
                    };
                    favZone.appendChild(btn);
                });
            }
            favZone.classList.remove('fav-zone-hidden');
            isListOpen = true;
        }
    }

    // ==========================================
    // 5. التحكم والضغط بداخل كارد المفضل المنفصل الثاني
    // ==========================================
    if (favTasbihBtn) {
        favTasbihBtn.onclick = function(e) {
            if(e) e.preventDefault();
            favCount++;
            clickSound.currentTime = 0;
            clickSound.play().catch(() => {});
            triggerVibration(40); // اهتزاز تفاعلي عند التسبيح المخصص

            favCountDisplay.style.transform = "translate(-50%, -50%) scale(1.2)";
            setTimeout(() => favCountDisplay.style.transform = "translate(-50%, -50%) scale(1)", 120);

            favCountDisplay.textContent = favCount;
            updateFavRing();

            if (favCount % favMax === 0) {
                triggerVibration(); // نبضة اكتمال الذكر المخصص
                if (typeof confetti === 'function') {
                    confetti({ particleCount: 50, spread: 35, origin: { y: 0.6 } });
                }
            }
        }
    }

    // ربط حدث المشاركة للذكر المفضل الحالي المخصص
    if (shareFavZekrBtn) {
        shareFavZekrBtn.onclick = function(e) {
            if(e) e.preventDefault();
            shareText(favTasbihBtn.textContent, `بعدد تكرار ${favMax} مرة`);
        }
    }

    if (favResetBtn) {
        favResetBtn.onclick = function(e) {
            if(e) e.preventDefault();
            favCount = 0;
            favCountDisplay.textContent = favCount;
            updateFavRing();
        }
    }

    if (backToMainBtn) {
        backToMainBtn.onclick = function(e) {
            if(e) e.preventDefault();
            if(customFavCard) customFavCard.classList.add('fav-card-hidden');
            if(mainZekrCard) mainZekrCard.classList.remove('fav-card-hidden');
        }
    }

    // ==========================================
    // 6. زرار إعادة بياناتي (تصفير ومسح فوري وشامل)
    // ==========================================
    resetBtn.onclick = function(e) {
        if(e) e.preventDefault();
        if (confirm("تنبيه: سيتم تصفير كافة العدادات وحذف جميع أذكارك المفضلة المضافة نهائياً من هذا المتصفح، هل تود الاستمرار؟")) {
            currentCount = 0;
            currentIndex = 0;
            favCount = 0;
            
            userAzkarList = []; 
            if (favZone) {
                favZone.innerHTML = `<p style="color: #4a5160; font-size: 13px; text-align: center; margin: 5px 0;">لم تقم بإضافة أذكار بعد.</p>`;
                favZone.classList.add('fav-zone-hidden');
            }
            isListOpen = false;
            
            localStorage.removeItem("dhikrCount");
            localStorage.removeItem("dhikrIndex");
            localStorage.removeItem("my_premium_azkar_db");
            
            updateDisplay();
            if (customFavCard) customFavCard.classList.add('fav-card-hidden');
            if (mainZekrCard) mainZekrCard.classList.remove('fav-card-hidden');
            
            alert("تمت إعادة تعيين كافة البيانات ومسح الأذكار بنجاح.");
        }
    }
});

// الأكواد الإضافية الملحقة بكودك الأصلي للـ SEO والتحرك العلوي
if (typeof gtag === 'function') {
    gtag('event', 'purchase_click', { 'event_category': 'CTA' });
}

document.addEventListener('contextmenu', e => e.preventDefault());

window.addEventListener('scroll', () => {
    const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    const progressBar = document.getElementById('scrollProgress');
    if (progressBar) {
        progressBar.style.width = scrolled + '%';
    }
});

document.addEventListener("DOMContentLoaded", function() {
    const quranPlayer = document.getElementById("quranPlayer");

    if (quranPlayer) {
        // بمجرد أن يقوم المستخدم بالضغط على زر تشغيل الفيديو (Play)
        quranPlayer.addEventListener("play", function() {
            // يتم إلغاء كتم الصوت برمجياً فوراً ليعمل الصوت بشكل طبيعي جداً
            quranPlayer.muted = false;
        });
    }
});




// ==============================================
// قائمة اختيار اللغات
// ==============================================

function toggleLanguageMenu() {
    const menu = document.getElementById("languageMenu");

    if (!menu) return;

    menu.style.display =
        menu.style.display === "block" ? "none" : "block";
}


// اختيار اللغة المطلوبة مباشرة
function selectSiteLanguage(lang) {

    if (!["ar", "en", "fr"].includes(lang)) return;

    // استخدام محرك الترجمة الأصلي
    updateLanguage(lang);

    // إغلاق القائمة بعد الاختيار
    const menu = document.getElementById("languageMenu");

    if (menu) {
        menu.style.display = "none";
    }
}


// إغلاق القائمة عند الضغط خارجها
document.addEventListener("click", function(event) {

    const wrapper = document.getElementById("customLangWrapper");
    const menu = document.getElementById("languageMenu");

    if (wrapper && menu && !wrapper.contains(event.target)) {
        menu.style.display = "none";
    }

});































