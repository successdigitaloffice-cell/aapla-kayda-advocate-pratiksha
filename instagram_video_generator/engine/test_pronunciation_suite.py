"""
Pronunciation Test Suite - 50 Legal Terms + 30 Numbers/Dates
Validates normalization and Edge-TTS synthesis for Advocate Pratiksha
"""

import os
import sys
import asyncio
import edge_tts

CURRENT_DIR = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, CURRENT_DIR)

from marathi_normalizer import (
    normalize_marathi_text,
    LEGAL_TEST_CASES_50,
    NUMBER_TEST_CASES_30,
    JODSHABDH_TEST_CASES_40
)

async def test_single_tts(text: str, voice: str = "mr-IN-AarohiNeural") -> bool:
    try:
        comm = edge_tts.Communicate(text, voice)
        async for chunk in comm.stream():
            pass
        return True
    except Exception as e:
        return False

def run_audit():
    print("=" * 90)
    print("     AAPLA KAYDA - MARATHI LEGAL PRONUNCIATION AUDIT SUITE")
    print("     Advocate Pratiksha - 50 Legal Terms + 30 Numbers/Sections Test")
    print("=" * 90)

    results = []

    # 1. Test 50 Legal Terms
    print("\n[PART A] Testing 50 Legal Terms...")
    legal_passed = 0
    for idx, (orig, exp) in enumerate(LEGAL_TEST_CASES_50, 1):
        norm = normalize_marathi_text(orig)
        # Check match
        matched = (norm.strip() == exp.strip()) or (exp in norm)
        status = "PASS" if matched else "FAIL"
        if matched:
            legal_passed += 1
        results.append({
            "category": "Legal Term",
            "id": f"L-{idx:02d}",
            "original": orig,
            "normalized": norm,
            "expected": exp,
            "status": status
        })

    # 2. Test 30 Numbers / Sections / Dates
    print("[PART B] Testing 30 Numbers, Sections, Dates, Currencies...")
    num_passed = 0
    for idx, (orig, exp) in enumerate(NUMBER_TEST_CASES_30, 1):
        norm = normalize_marathi_text(orig)
        matched = (norm.strip() == exp.strip()) or (exp in norm)
        status = "PASS" if matched else "FAIL"
        if matched:
            num_passed += 1
        results.append({
            "category": "Number/Date",
            "id": f"N-{idx:02d}",
            "original": orig,
            "normalized": norm,
            "expected": exp,
            "status": status
        })

    # 3. Test 25 Advanced Inflections, Ranges, Acronyms & Municipal Cases
    ADVANCED_ACCURACY_TEST_CASES_25 = [
        ("7/12 वर", "सातबाऱ्यावर"),
        ("७/१२ वरील", "सातबाऱ्यावरील"),
        ("7/12 वरून", "सातबाऱ्यावरून"),
        ("7/12 चा", "सातबाऱ्याचा"),
        ("7/12 ची", "सातबाऱ्याची"),
        ("7/12 चे", "सातबाऱ्याचे"),
        ("मनपाची", "महापालिकेची"),
        ("मनपाने", "महापालिकेने"),
        ("मनपा", "महापालिका"),
        ("1 ते 3 गुंठे", "एक ते तीन गुंठे"),
        ("१ ते २ गुंठे", "एक ते दोन गुंठे"),
        ("15 ते 30 दिवस", "पंधरा ते तीस दिवस"),
        ("कलम 8-ब", "कलम आठ ब"),
        ("कलम 175(3)", "कलम एकशे पंच्याहत्तर उपकलम तीन"),
        ("कलम 318(4)", "कलम तीनशे अठरा उपकलम चार"),
        ("कलम 5(2)", "कलम पाच उपकलम दोन"),
        ("पायरी १", "पायरी क्रमांक एक"),
        ("पायरी २", "पायरी क्रमांक दोन"),
        ("पायरी ३", "पायरी क्रमांक तीन"),
        ("वर्ग २", "वर्ग दोन"),
        ("फॉर्म १६", "फॉर्म क्रमांक सोळा"),
        ("उपअधीक्षक भूमी अभिलेख (DySLR)", "उपअधीक्षक भूमी अभिलेख (डी.वाय.एस.एल.आर.)"),
        ("भारतीय नागरिक सुरक्षा संहिता (BNSS)", "भारतीय नागरिक सुरक्षा संहिता (बी.एन.एस.एस.)"),
        ("सायबर हेल्पलाइन १९३०", "सायबर हेल्पलाईन क्रमांक एकोणीस तीस"),
        ("धनादेश बाऊन्स", "धनादेश बाऊन्स")
    ]

    print("[PART C] Testing 25 Advanced Inflections, Ranges & Municipal Pronunciations...")
    adv_passed = 0
    for idx, (orig, exp) in enumerate(ADVANCED_ACCURACY_TEST_CASES_25, 1):
        norm = normalize_marathi_text(orig)
        matched = (norm.strip() == exp.strip()) or (exp in norm)
        status = "PASS" if matched else "FAIL"
        if matched:
            adv_passed += 1
        results.append({
            "category": "Advanced Accuracy",
            "id": f"A-{idx:02d}",
            "original": orig,
            "normalized": norm,
            "expected": exp,
            "status": status
        })

    # 4. Test 40 Jodshabdh & Compound Words (जोडशब्द व जोडाक्षरे)
    print("[PART D] Testing 40 Jodshabdh & Marathi Compound Words (जोडशब्द व जोडाक्षरे)...")
    jod_passed = 0
    for idx, (orig, exp) in enumerate(JODSHABDH_TEST_CASES_40, 1):
        norm = normalize_marathi_text(orig)
        matched = (norm.strip() == exp.strip()) or (exp in norm)
        status = "PASS" if matched else "FAIL"
        if matched:
            jod_passed += 1
        results.append({
            "category": "Jodshabdh",
            "id": f"J-{idx:02d}",
            "original": orig,
            "normalized": norm,
            "expected": exp,
            "status": status
        })

    # 5. Expanded Accuracy: Statutory Years, Portal Acronyms, Paired Sections & New Jodshabdh
    EXPANDED_ACCURACY_CASES = [
        ("NI Act 1881", "निगोशिएबल इन्स्ट्रुमेंट्स ॲक्ट धनादेश कायदा अठराशे एक्क्याऐंशी"),
        ("1948", "एकोणीसशे अठ्ठेचाळीस"),
        ("1988", "एकोणीसशे अठ्ठ्याऐंशी"),
        ("2015", "दोन हजार पंधरा"),
        ("2019", "दोन हजार एकोणीस"),
        ("कलम 32-ग", "कलम बत्तीस ग"),
        ("कलम 149 व 150", "कलम एकशे एकोणपन्नास व एकशे पन्नास"),
        ("कलम 2(f)", "कलम दोन उपकलम एफ"),
        ("Section 138", "कलम एकशे अडतीस"),
        ("E-Haqq पोर्टल", "ई हक्क प्रणाली पोर्टल"),
        ("E-Mojani", "ई मोजणी"),
        ("Mahabhumi", "महाभूमी पोर्टल"),
        ("GST आणि TDS", "जी.एस.टी. आणि टी.डी.एस."),
        ("UPI OTP KYC", "यु.पी.आय. ओ.टी.पी. के.वाय.सी."),
        ("PAN Card", "पॅन कार्ड"),
        ("UDCPR FSI", "यु.डी.सी.पी.आर. एकत्रित विकास नियंत्रण नियमावली एफ.एस.आय. चटई क्षेत्र निर्देशांक"),
        ("Transfer of Property Act", "मालमत्ता हस्तांतरण कायदा"),
        ("साठेखत", "साठे खत"),
        ("ताबापावती", "ताबा पावती"),
        ("इसारपावती", "इसार पावती"),
        ("न्यायनिर्णय", "न्याय निर्णय"),
        ("पूर्वपरवानगी", "पूर्व परवानगी"),
        ("वहिवाटदार", "वहिवाट दार"),
        ("कलमान्वये", "कलम अन्वये"),
        ("मुद्रांकशुल्क", "मुद्रांक शुल्क"),
        ("भोगवटादार (Class 2)", "भोगवटा दार (वर्ग दोन)"),
        ("1.10", "एक पॉईंट दहा"),
        ("कलम 36 व 36A", "कलम छत्तीस व छत्तीस ए"),
        ("कलम 7, 8 व 8B", "कलम सात, आठ व आठ बी"),
        ("CrPC 41A", "सी.आर.पी.सी. फौजदारी प्रक्रिया संहिता एकचाळीस ए"),
        ("कलम 21 व 39A", "कलम एकवीस व एकोणचाळीस ए"),
        ("MahaRERA", "महारेरा"),
        ("Registered Sale Deed", "नोंदणी कृत खरेदीखत रजिस्टर्ड सेल डीड"),
        ("Advocate Pratiksha", "ॲड व्होकेट प्रतीक्षा"),
        ("Anticipatory Bail", "अटक पूर्व जामीन"),
        ("Zero FIR", "झिरो एफ.आय.आर."),
        ("cybercrime.gov.in", "सायबर क्राईम डॉट जी.ओ.व्ही. डॉट इन"),
        ("कायद्यांतर्गत", "कायद्या अंतर्गत"),
        ("जिल्हाधिकाऱ्यांची", "जिल्हा धिकाऱ्यांची"),
        ("प्रांताधिकाऱ्यांची", "प्रांत अधिकाऱ्यांची"),
        ("अंमलबजावणी", "अंमल बजावणी"),
        ("अल्पवयीनत्व", "अल्पवयीन त्व"),
        ("10वी", "दहावी"),
        ("1-2 गुंठे", "एक ते दोन गुंठे"),
        ("मिथक vs सत्य", "मिथक विरुद्ध सत्य"),
        ("कलम 8B.", "कलम आठ बी."),
        ("E-Daakhil", "ई दाखल पोर्टल"),
        ("cms.rbi.org.in", "सी.एम.एस. डॉट आर.बी.आय. डॉट ओ.आर.जी. डॉट इन"),
        ("edaakhil.nic.in", "ई दाखल डॉट एन.आय.सी. डॉट इन"),
        ("Banking Ombudsman", "बँकिंग लोकपाल"),
        ("IFSC NEFT RTGS IMPS ATM CIBIL NPA", "आय.एफ.एस.सी. एन.ई.एफ.टी. आर.टी.जी.एस. आय.एम.पी.एस. ए.टी.एम. सिबिल स्कोअर एन.पी.ए."),
        ("Leave & License", "लिव्ह अँड लायसन्स भाडे करार"),
        ("HMA", "हिंदू विवाह कायदा एच.एम.ए."),
        ("Affidavit of Assets & Liabilities", "मालमत्ता व उत्पन्नाचे शपथ पत्र"),
        ("RFCTLARR", "भूसंपादन कायदा"),
        ("Good Samaritan", "गुड समॅरिटन"),
        ("कायद्यानुसार", "कायद्या नुसार"),
        ("निर्णयानुसार", "निर्णया नुसार"),
        ("व्हॉट्सॲप", "व्हॉट्स ॲप"),
        ("ट्रान्झॅक्शन", "ट्रान झॅक्शन")
    ]
    print("[PART F] Testing Expanded Years, Statutory Sections, Acronyms & New Jodshabdh...")
    exp_passed = 0
    for idx, (orig, exp) in enumerate(EXPANDED_ACCURACY_CASES, 1):
        norm = normalize_marathi_text(orig)
        matched = (norm.strip() == exp.strip()) or (exp in norm)
        status = "PASS" if matched else "FAIL"
        if matched:
            exp_passed += 1
        results.append({
            "category": "Expanded Accuracy",
            "id": f"E-{idx:02d}",
            "original": orig,
            "normalized": norm,
            "expected": exp,
            "status": status
        })

    # Verify default TTS speed_to_rate is +10% (1.10x)
    PARENT_DIR = os.path.dirname(CURRENT_DIR)
    if PARENT_DIR not in sys.path:
        sys.path.insert(0, PARENT_DIR)
    from engine.tts_engine import speed_to_rate
    default_rate = speed_to_rate(None)
    rate_110 = speed_to_rate(1.10)
    assert default_rate == "+10%", f"Expected default rate '+10%', got {default_rate}"
    assert rate_110 == "+10%", f"Expected 1.10 rate '+10%', got {rate_110}"

    # Print Formatted Markdown Table
    print("\n" + "-" * 90)
    print(f"{'ID':<6} | {'Original Text':<22} | {'Normalized Text':<35} | {'Status'}")
    print("-" * 90)
    for r in results:
        print(f"{r['id']:<6} | {r['original']:<22} | {r['normalized']:<35} | {r['status']}")

    print("-" * 90)
    print(f"Total Legal Terms Tested: {len(LEGAL_TEST_CASES_50)} | Passed: {legal_passed}/{len(LEGAL_TEST_CASES_50)}")
    print(f"Total Numbers/Dates Tested: {len(NUMBER_TEST_CASES_30)} | Passed: {num_passed}/{len(NUMBER_TEST_CASES_30)}")
    print(f"Total Advanced Accuracy Tested: {len(ADVANCED_ACCURACY_TEST_CASES_25)} | Passed: {adv_passed}/{len(ADVANCED_ACCURACY_TEST_CASES_25)}")
    print(f"Total Jodshabdh Tested: {len(JODSHABDH_TEST_CASES_40)} | Passed: {jod_passed}/{len(JODSHABDH_TEST_CASES_40)}")
    print(f"Total Expanded Accuracy Tested: {len(EXPANDED_ACCURACY_CASES)} | Passed: {exp_passed}/{len(EXPANDED_ACCURACY_CASES)}")
    print(f"Default Speech Rate Check: speed_to_rate(None) == '{default_rate}', speed_to_rate(1.10) == '{rate_110}' (PASS)")
    overall_pass = (
        (legal_passed == len(LEGAL_TEST_CASES_50)) and 
        (num_passed == len(NUMBER_TEST_CASES_30)) and 
        (adv_passed == len(ADVANCED_ACCURACY_TEST_CASES_25)) and 
        (jod_passed == len(JODSHABDH_TEST_CASES_40)) and
        (exp_passed == len(EXPANDED_ACCURACY_CASES))
    )
    print(f"Overall Pronunciation Engine Status: {'100% PASS' if overall_pass else 'ISSUES FOUND'}")
    print("=" * 90)

    # 6. Live TTS Voice Synthesis Test at Default 1.10x (+10%) Rate
    print(f"\n[PART E] Live Edge-TTS Voice Synthesis Test (Rate: {default_rate} / 1.10x)...")
    test_phrase = normalize_marathi_text("7/12 उतारा, कलम 149 व 150 आणि NI Act 1881 कलम 138 अंतर्गत E-Haqq पोर्टलवर 2026 मधील सर्वोच्च न्यायालय निकाल.")
    print(f"Synthesizing test phrase: '{test_phrase}'")
    out_dir = os.path.join(CURRENT_DIR, "..", "uploads")
    os.makedirs(out_dir, exist_ok=True)
    out_file = os.path.join(out_dir, "pronunciation_test_out.mp3")

    async def generate_sample():
        comm = edge_tts.Communicate(test_phrase, "mr-IN-AarohiNeural", rate=default_rate)
        await comm.save(out_file)

    asyncio.run(generate_sample())
    if os.path.exists(out_file) and os.path.getsize(out_file) > 1000:
        print(f"✓ Audio file generated successfully at {default_rate}: {out_file} ({os.path.getsize(out_file)} bytes)")
    else:
        print("✗ Audio synthesis failed!")

    return results

if __name__ == '__main__':
    run_audit()
