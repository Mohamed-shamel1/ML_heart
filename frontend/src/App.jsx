import { useState } from 'react'
import './App.css'

function App() {
  const [formData, setFormData] = useState({
    age: 50, sex: 1, cp: 0, trestbps: 120, chol: 200, 
    fbs: 0, restecg: 0, thalach: 150, exang: 0, 
    oldpeak: 1.0, slope: 1, ca: 0, thal: 2
  })
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setResult(null)
    
    try {
      const response = await fetch('http://localhost:5000/api/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })
      const data = await response.json()
      setResult(data)
    } catch (error) {
      alert("Error connecting to backend: " + error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app-container" dir="rtl">
      <header className="main-header">
        <div className="badge">نظام ذكاء اصطناعي لتشخيص أمراض القلب</div>
        <p className="subtitle">تقنية متقدمة تهدف لمساعدة الأطباء والمرضى في التنبؤ المبكر بمشاكل القلب بدقة تصل إلى 98%</p>
        
        <div className="info-box">
          <h3>👋 مرحباً بك في نظامنا الذكي</h3>
          <p>هذا النظام يستخدم خوارزميات <strong>Random Forest</strong> لتحليل بياناتك الحيوية. يرجى ملء الحقول أدناه بناءً على تقريرك الطبي للحصول على تحليل فوري.</p>
          <div className="team-info">
            إعداد الفريق: 
            <ul className="team-list">
              <li>محمد مصطفى كمال زكي</li>
              <li>نبيلة عبده متولي</li>
              <li>محمد شامل محمد</li>
              <li>سمير علي عوض السيد</li>
            </ul>
          </div>
        </div>
      </header>

      <div className="glass-card">
        <div className="card-header">
          <h2>📝 إدخال البيانات الحيوية</h2>
          <p>يرجى التأكد من دقة البيانات للحصول على أفضل نتيجة</p>
        </div>
        
        <form onSubmit={handleSubmit} className="prediction-form">
          <div className="form-grid">
            <div className="input-group">
              <label>العمر</label>
              <input type="number" id="age" value={formData.age} onChange={handleChange} placeholder="مثل: 45" required />
              <span className="hint">أدخل العمر بالسنوات</span>
            </div>
            <div className="input-group">
              <label>الجنس</label>
              <select id="sex" value={formData.sex} onChange={handleChange}>
                <option value="1">ذكر</option>
                <option value="0">أنثى</option>
              </select>
              <span className="hint">اختر الجنس البيولوجي</span>
            </div>
            <div className="input-group">
              <label>نوع ألم الصدر</label>
              <select id="cp" value={formData.cp} onChange={handleChange}>
                <option value="0">ذبحة صدرية نموذجية</option>
                <option value="1">ذبحة صدرية غير نموذجية</option>
                <option value="2">ألم غير متعلق بالذبحة</option>
                <option value="3">بدون أعراض</option>
              </select>
              <span className="hint">وصف شدة ونوع ألم الصدر</span>
            </div>
            <div className="input-group">
              <label>ضغط الدم</label>
              <input type="number" id="trestbps" value={formData.trestbps} onChange={handleChange} placeholder="مثل: 120" required />
              <span className="hint">ضغط الدم عند الراحة (mmHg)</span>
            </div>
            <div className="input-group">
              <label>الكوليسترول</label>
              <input type="number" id="chol" value={formData.chol} onChange={handleChange} placeholder="مثل: 200" required />
              <span className="hint">مستوى الكوليسترول في الدم (mg/dl)</span>
            </div>
            <div className="input-group">
              <label>سكر الدم الصائم</label>
              <select id="fbs" value={formData.fbs} onChange={handleChange}>
                <option value="0">أقل من 120</option>
                <option value="1">أكثر من 120</option>
              </select>
              <span className="hint">هل نسبة السكر الصائم 120 mg/dl؟</span>
            </div>
            <div className="input-group">
              <label>نتائج تخطيط القلب</label>
              <select id="restecg" value={formData.restecg} onChange={handleChange}>
                <option value="0">طبيعي</option>
                <option value="1">اضطراب في موجة ST-T</option>
                <option value="2">تضخم البطين الأيسر</option>
              </select>
              <span className="hint">نتائج رسم القلب الكهربائي عند الراحة</span>
            </div>
            <div className="input-group">
              <label>أقصى نبض للقلب</label>
              <input type="number" id="thalach" value={formData.thalach} onChange={handleChange} placeholder="مثل: 150" required />
              <span className="hint">أعلى معدل ضربات قلب تم الوصول إليه</span>
            </div>
            <div className="input-group">
              <label>ذبحة ناتجة عن المجهود</label>
              <select id="exang" value={formData.exang} onChange={handleChange}>
                <option value="0">لا</option>
                <option value="1">نعم</option>
              </select>
              <span className="hint">هل يحدث ألم عند ممارسة الرياضة؟</span>
            </div>
            <div className="input-group">
              <label>انخفاض قطاع ST</label>
              <input type="number" step="0.1" id="oldpeak" value={formData.age === '' ? '' : formData.oldpeak} onChange={handleChange} placeholder="مثل: 1.0" required />
              <span className="hint">قيمة انخفاض ST الناتج عن المجهود مقارنة بالراحة (موجودة في فحص الجهد)</span>
            </div>
            <div className="input-group">
              <label>ميل قطاع ST</label>
              <select id="slope" value={formData.slope} onChange={handleChange}>
                <option value="0">صاعد (Upsloping)</option>
                <option value="1">مسطح (Flat)</option>
                <option value="2">هابط (Downsloping)</option>
              </select>
              <span className="hint">شكل الموجة الكهربائية أثناء ذروة المجهود</span>
            </div>
            <div className="input-group">
              <label>الأوعية الملونة</label>
              <input type="number" id="ca" value={formData.ca} onChange={handleChange} min="0" max="4" required />
              <span className="hint">عدد الأوعية الدموية الرئيسية التي ظهرت في فحص القسطرة (0-4)</span>
            </div>
            <div className="input-group">
              <label>فحص الثلاسيميا</label>
              <select id="thal" value={formData.thal} onChange={handleChange}>
                <option value="1">طبيعي (Normal)</option>
                <option value="2">عطل ثابت (Fixed Defect)</option>
                <option value="3">عطل قابل للإصلاح (Reversible Defect)</option>
              </select>
              <span className="hint">نتيجة فحص الدم الوراثي الخاص بنسبة الهيموجلوبين</span>
            </div>
          </div>

          <button type="submit" className="predict-btn" disabled={loading}>
            {loading ? <div className="spinner"></div> : "تحليل الحالة باستخدام الذكاء الاصطناعي"}
          </button>
        </form>

        {result && (
          <div className={`result-box ${result.prediction === 'Positive' ? 'positive' : 'negative'}`}>
            <div className="result-badge">تحليل الحالة الفردية</div>
            <h2>النتيجة: {result.prediction === 'Positive' ? 'إيجابي (توجد خطورة)' : 'سلبي (حالة مستقرة)'}</h2>
            
            <div className="risk-indicator">
              <div className="risk-label">
                <span>مستوى خطورة الإصابة بناءً على المدخلات:</span>
                <span className="risk-percent">{result.probability}%</span>
              </div>
              <div className="meter">
                <span className="meter-fill" style={{ 
                  width: `${result.probability}%`,
                  background: result.prediction === 'Positive' 
                    ? `linear-gradient(to left, #ff4d4d, #f43f5e)` 
                    : `linear-gradient(to left, #4ade80, #22c55e)`
                }}></span>
              </div>
            </div>

            <p className="advice">
              {result.prediction === 'Positive' 
                ? "⚠️ تنبيه: تشير التحليلات إلى وجود علامات مرضية. يرجى التوجه لأقرب مركز قلب للفحص السريري." 
                : "✅ تطمين: المؤشرات الحيوية ضمن النطاق الآمن. استمر في ممارسة الرياضة وتناول الغذاء الصحي."}
            </p>
            
            <div className="accuracy-disclaimer">
              * ملاحظة: هذه النسبة تعبر عن احتمالية الإصابة لهذه الحالة فقط. دقة النظام العامة في الاختبارات هي 98.5%.
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
