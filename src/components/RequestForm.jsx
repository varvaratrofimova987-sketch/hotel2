"use client";

import { useState } from "react";

export default function RequestForm({ service, onBack, onSubmit }) {
  const now = new Date();
  const currentDate = now.toISOString().split('T')[0];
  const oneHourLater = new Date(now.getTime() + 60 * 60 * 1000);
  const defaultTime = oneHourLater.toTimeString().slice(0, 5);

  const [formData, setFormData] = useState({
    date: currentDate,
    time: defaultTime,
    guests: 2,
    roomNumber: '',
    option: service.options[0],
    specialRequests: '',
    preferredView: 'lake',
    floorPreference: 'high',
    additionalServices: [],
    arrivalMethod: 'car',
    contactMethod: 'email'
  });
  
  const [errors, setErrors] = useState({});
  const [focused, setFocused] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (type === 'checkbox') {
      if (name === 'additionalServices') {
        setFormData(prev => ({
          ...prev,
          additionalServices: checked 
            ? [...prev.additionalServices, value]
            : prev.additionalServices.filter(item => item !== value)
        }));
      }
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.roomNumber || formData.roomNumber.length < 3) {
      newErrors.roomNumber = 'Room number must be at least 3 digits';
    }
    if (!formData.date) newErrors.date = 'Please select a date';
    if (!formData.time) newErrors.time = 'Please select a time';
    if (formData.guests < 1) newErrors.guests = 'At least 1 guest';
    if (formData.guests > 10) newErrors.guests = 'Maximum 10 guests';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setIsSubmitting(true);
    setTimeout(() => {
      onSubmit(formData);
      setIsSubmitting(false);
    }, 800);
  };

  const fields = [
    { name: 'date', label: 'Date', type: 'date', icon: '📅' },
    { name: 'time', label: 'Time', type: 'time', icon: '🕐' },
    { name: 'guests', label: 'Guests', type: 'number', icon: '👥', min: 1, max: 10 },
    { name: 'roomNumber', label: 'Room Number', type: 'text', icon: '🏠', placeholder: 'e.g., 1205', required: true }
  ];

  const additionalServices = [
    { id: 'welcomeDrink', label: 'Welcome Drink', icon: '🥂' },
    { id: 'breakfast', label: 'Breakfast', icon: '🍳' },
    { id: 'lateCheckout', label: 'Late Checkout', icon: '⏰' },
    { id: 'airportTransfer', label: 'Airport Transfer', icon: '🚗' },
    { id: 'flowerArrangement', label: 'Flower Arrangement', icon: '🌸' },
    { id: 'romanticSetup', label: 'Romantic Setup', icon: '❤️' },
  ];

  const viewOptions = [
    { value: 'lake', label: 'Lake View', icon: '🌊' },
    { value: 'city', label: 'City View', icon: '🌆' },
    { value: 'garden', label: 'Garden View', icon: '🌿' },
    { value: 'mountain', label: 'Mountain View', icon: '🏔️' },
  ];

  const floorOptions = [
    { value: 'low', label: 'Low', icon: '1️⃣' },
    { value: 'medium', label: 'Medium', icon: '2️⃣' },
    { value: 'high', label: 'High', icon: '3️⃣' },
    { value: 'top', label: 'Top', icon: '4️⃣' },
  ];

  return (
    <div className="min-h-screen bg-[#0a1628] pb-20 overflow-x-hidden">
      {/* Фоновые элементы */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 right-20 w-96 h-96 bg-amber-500/[0.04] rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-amber-400/[0.03] rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-500/[0.02] rounded-full blur-3xl"></div>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noise%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%223%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noise)%22 opacity=%220.3%22/%3E%3C/svg%3E')] opacity-5"></div>
      </div>

      {/* Хедер */}
      <div className="bg-[#0d1b2a]/95 backdrop-blur-xl sticky top-0 z-20 border-b border-white/5">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center gap-4">
          <button 
            onClick={onBack} 
            className="group relative w-10 h-10 flex items-center justify-center text-amber-400 hover:text-amber-300 transition-all duration-500 hover:scale-110"
          >
            <span className="relative z-10 text-2xl">←</span>
            <span className="absolute inset-0 bg-amber-400/10 rounded-full scale-0 group-hover:scale-100 transition-transform duration-300"></span>
          </button>
          <div className="flex items-center gap-3 flex-1">
            <div className="w-10 h-10 bg-gradient-to-br from-amber-500/20 to-amber-600/10 rounded-xl flex items-center justify-center border border-amber-500/20">
              <span className="text-xl">{service.icon}</span>
            </div>
            <div>
              <p className="text-white/30 text-[10px] uppercase tracking-[0.2em]">Requesting</p>
              <span className="font-semibold text-white text-base">{service.title}</span>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-pulse"></div>
            <div className="w-1.5 h-1.5 bg-amber-500/50 rounded-full animate-pulse" style={{ animationDelay: '0.3s' }}></div>
            <div className="w-1.5 h-1.5 bg-amber-500/30 rounded-full animate-pulse" style={{ animationDelay: '0.6s' }}></div>
          </div>
        </div>
      </div>
      
      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="bg-[#0d1b2a]/60 backdrop-blur-xl rounded-2xl p-6 md:p-8 border border-white/5 shadow-2xl shadow-amber-500/[0.02]">
          
          {/* Заголовок */}
          <div className="text-center mb-8">
            <h2 className="text-2xl font-serif font-bold text-amber-100">
              Complete Your Request
            </h2>
            <div className="w-16 h-0.5 bg-gradient-to-r from-amber-500 to-amber-600 mx-auto mt-3"></div>
            <p className="text-white/30 text-sm mt-3">Fill in the details below to confirm your booking</p>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Service & Option в одной строке */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                <p className="text-white/30 text-[10px] uppercase tracking-[0.15em]">Service</p>
                <p className="text-white font-medium mt-1 text-sm">{service.title}</p>
              </div>
              <div>
                <label className="block text-white/40 text-xs font-medium mb-1.5 flex items-center gap-1.5">
                  <span className="text-amber-400">✦</span> Option
                </label>
                <select 
                  name="option" 
                  value={formData.option} 
                  onChange={handleChange} 
                  className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white text-sm appearance-none focus:outline-none focus:border-amber-500/40 transition-all duration-300 hover:border-white/20"
                >
                  {service.options.map(opt => (
                    <option key={opt} value={opt} className="bg-[#0d1b2a]">{opt}</option>
                  ))}
                </select>
              </div>
            </div>
            
            {/* Поля формы */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {fields.map((field) => (
                <div key={field.name} className={field.name === 'roomNumber' ? 'md:col-span-2' : ''}>
                  <label className="block text-white/40 text-xs font-medium mb-1.5 flex items-center gap-1.5">
                    <span className="text-amber-400">{field.icon}</span>
                    {field.label}
                    {field.required && <span className="text-amber-400 text-[10px]">*</span>}
                  </label>
                  <div className="relative">
                    <input
                      type={field.type}
                      name={field.name}
                      value={formData[field.name]}
                      onChange={handleChange}
                      onFocus={() => setFocused(field.name)}
                      onBlur={() => setFocused(null)}
                      min={field.min}
                      max={field.max}
                      placeholder={field.placeholder}
                      className={`w-full px-4 py-2.5 bg-white/5 border rounded-xl text-white text-sm placeholder:text-white/15 focus:outline-none transition-all duration-300 ${
                        errors[field.name] 
                          ? 'border-red-500/50' 
                          : focused === field.name 
                            ? 'border-amber-500/40 shadow-[0_0_30px_rgba(251,191,36,0.05)]' 
                            : 'border-white/10 hover:border-white/20'
                      }`}
                    />
                    {!errors[field.name] && formData[field.name] && focused !== field.name && field.name !== 'roomNumber' && (
                      <div className="absolute right-3 top-1/2 -translate-y-1/2 text-emerald-400/60">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7"/>
                        </svg>
                      </div>
                    )}
                  </div>
                  {errors[field.name] && (
                    <p className="text-red-400/70 text-[10px] mt-1 flex items-center gap-1">
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4M12 16h.01"/>
                      </svg>
                      {errors[field.name]}
                    </p>
                  )}
                </div>
              ))}
            </div>

            {/* Preferred View */}
            <div>
              <label className="block text-white/40 text-xs font-medium mb-2 flex items-center gap-1.5">
                <span className="text-amber-400">🏔️</span> Preferred View
              </label>
              <div className="grid grid-cols-4 gap-1.5">
                {viewOptions.map((view) => (
                  <button
                    key={view.value}
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, preferredView: view.value }))}
                    className={`py-2.5 rounded-xl text-center transition-all duration-300 ${
                      formData.preferredView === view.value
                        ? 'bg-gradient-to-br from-amber-500/20 to-amber-600/10 border-amber-500/30 shadow-[0_0_30px_rgba(251,191,36,0.08)]'
                        : 'bg-white/5 border-white/5 hover:bg-white/10'
                    } border`}
                  >
                    <div className="text-lg">{view.icon}</div>
                    <div className={`text-[10px] font-medium mt-0.5 ${
                      formData.preferredView === view.value ? 'text-amber-300' : 'text-white/30'
                    }`}>
                      {view.label}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Floor Preference */}
            <div>
              <label className="block text-white/40 text-xs font-medium mb-2 flex items-center gap-1.5">
                <span className="text-amber-400">🏢</span> Floor Preference
              </label>
              <div className="grid grid-cols-4 gap-1.5">
                {floorOptions.map((floor) => (
                  <button
                    key={floor.value}
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, floorPreference: floor.value }))}
                    className={`py-2.5 rounded-xl text-center transition-all duration-300 ${
                      formData.floorPreference === floor.value
                        ? 'bg-gradient-to-br from-amber-500/20 to-amber-600/10 border-amber-500/30 shadow-[0_0_30px_rgba(251,191,36,0.08)]'
                        : 'bg-white/5 border-white/5 hover:bg-white/10'
                    } border`}
                  >
                    <div className="text-lg">{floor.icon}</div>
                    <div className={`text-[10px] font-medium mt-0.5 ${
                      formData.floorPreference === floor.value ? 'text-amber-300' : 'text-white/30'
                    }`}>
                      {floor.label}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Additional Services */}
            <div>
              <label className="block text-white/40 text-xs font-medium mb-2 flex items-center gap-1.5">
                <span className="text-amber-400">⭐</span> Additional Services
                <span className="text-white/20 text-[10px] ml-auto">Optional</span>
              </label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-1.5">
                {additionalServices.map((service) => (
                  <label
                    key={service.id}
                    className={`flex items-center gap-2 px-3 py-2 rounded-xl border cursor-pointer transition-all duration-300 ${
                      formData.additionalServices.includes(service.value)
                        ? 'bg-gradient-to-br from-amber-500/15 to-amber-600/5 border-amber-500/25'
                        : 'bg-white/5 border-white/5 hover:bg-white/10'
                    }`}
                  >
                    <input
                      type="checkbox"
                      name="additionalServices"
                      value={service.value}
                      checked={formData.additionalServices.includes(service.value)}
                      onChange={handleChange}
                      className="w-3.5 h-3.5 rounded bg-white/5 border border-white/20 text-amber-500 focus:ring-amber-500/20"
                    />
                    <span className="text-sm">{service.icon}</span>
                    <span className={`text-[10px] ${
                      formData.additionalServices.includes(service.value) ? 'text-amber-300' : 'text-white/30'
                    }`}>
                      {service.label}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Arrival Method */}
            <div>
              <label className="block text-white/40 text-xs font-medium mb-2 flex items-center gap-1.5">
                <span className="text-amber-400">🚗</span> Arrival Method
              </label>
              <div className="grid grid-cols-4 gap-1.5">
                {[
                  { value: 'car', label: 'Car', icon: '🚗' },
                  { value: 'airport', label: 'Airport', icon: '✈️' },
                  { value: 'train', label: 'Train', icon: '🚂' },
                  { value: 'walking', label: 'Walking', icon: '🚶' },
                ].map((method) => (
                  <button
                    key={method.value}
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, arrivalMethod: method.value }))}
                    className={`py-2.5 rounded-xl text-center transition-all duration-300 ${
                      formData.arrivalMethod === method.value
                        ? 'bg-gradient-to-br from-amber-500/20 to-amber-600/10 border-amber-500/30 shadow-[0_0_30px_rgba(251,191,36,0.08)]'
                        : 'bg-white/5 border-white/5 hover:bg-white/10'
                    } border`}
                  >
                    <div className="text-lg">{method.icon}</div>
                    <div className={`text-[10px] font-medium mt-0.5 ${
                      formData.arrivalMethod === method.value ? 'text-amber-300' : 'text-white/30'
                    }`}>
                      {method.label}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Special Requests */}
            <div>
              <label className="block text-white/40 text-xs font-medium mb-1.5 flex items-center gap-1.5">
                <span className="text-amber-400">💭</span> Special Requests
                <span className="text-white/20 text-[10px] ml-auto">Optional</span>
              </label>
              <textarea
                name="specialRequests"
                value={formData.specialRequests}
                onChange={handleChange}
                rows="2"
                placeholder="Any special requests..."
                className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white text-sm placeholder:text-white/15 focus:outline-none focus:border-amber-500/40 transition-all duration-300 resize-none hover:border-white/20"
              />
            </div>

            {/* Info */}
            <div className="flex items-center gap-4 p-3 bg-white/5 rounded-xl border border-white/5">
              <div className="w-8 h-8 bg-amber-500/10 rounded-full flex items-center justify-center flex-shrink-0">
                <svg className="w-4 h-4 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5"/>
                  <polyline points="12 6 12 12 16 14" stroke="currentColor" strokeWidth="1.5"/>
                </svg>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-white/20 text-[10px] uppercase tracking-[0.1em]">Processing Time</p>
                <p className="text-white/40 text-xs mt-0.5">Your request will be processed within 15 minutes</p>
              </div>
              <div className="flex items-center gap-0.5">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="w-1 h-1 bg-amber-500/30 rounded-full animate-pulse" style={{ animationDelay: `${i * 0.2}s` }}></div>
                ))}
              </div>
            </div>
            
            {/* Submit */}
            <button
              type="submit"
              disabled={isSubmitting}
              className={`group relative w-full py-3.5 rounded-xl font-semibold text-sm overflow-hidden transition-all duration-500 ${
                isSubmitting 
                  ? 'bg-white/10 text-white/30 cursor-not-allowed' 
                  : 'bg-gradient-to-r from-amber-500 to-amber-600 text-white shadow-lg shadow-amber-500/10 hover:shadow-amber-500/25 hover:scale-[1.01]'
              }`}
            >
              <span className="relative z-10 flex items-center justify-center gap-2 group-hover:gap-3 transition-all duration-300">
                {isSubmitting ? (
                  <>
                    <svg className="w-4 h-4 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Processing...
                  </>
                ) : (
                  <>
                    Generate Request Code
                    <svg className="w-4 h-4 group-hover:translate-x-1 group-hover:scale-110 transition-all duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                    </svg>
                  </>
                )}
              </span>
              {!isSubmitting && (
                <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-amber-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}