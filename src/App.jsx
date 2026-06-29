import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ServiceCard from './components/ServiceCard';
import ServiceDetails from './components/ServiceDetails';
import RequestForm from './components/RequestForm';
import SuccessScreen from './components/SuccessScreen';
import { services } from './data/services';
import { generateRequestCode, saveRequest } from './utils/requestUtils';

function App() {
  const [currentScreen, setCurrentScreen] = useState('main');
  const [selectedService, setSelectedService] = useState(null);
  const [generatedCode, setGeneratedCode] = useState('');
  
  const handleSelectService = (service) => {
    setSelectedService(service);
    setCurrentScreen('details');
  };
  
  const handleBack = () => {
    setCurrentScreen('main');
    setSelectedService(null);
  };
  
  const handleBook = (service) => {
    setCurrentScreen('form');
  };
  
  const handleFormSubmit = (formData) => {
    // Генерируем код
    const requestCode = generateRequestCode(
      selectedService.code,
      formData.roomNumber
    );
    
    // Сохраняем заявку
    const newRequest = {
      code: requestCode,
      serviceCode: selectedService.code,
      serviceName: selectedService.title,
      roomNumber: formData.roomNumber,
      date: formData.date,
      time: formData.time,
      guests: formData.guests,
      option: formData.option,
      price: selectedService.price
    };
    
    saveRequest(newRequest);
    setGeneratedCode(requestCode);
    setCurrentScreen('success');
  };
  
  const handleNewRequest = () => {
    setCurrentScreen('main');
    setSelectedService(null);
    setGeneratedCode('');
  };
  
  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      
      {currentScreen === 'main' && (
        <>
          <Hero />
          <main className="max-w-6xl mx-auto px-4 py-12">
            <h2 className="text-2xl font-bold text-center mb-8">Our Services</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map(service => (
                <ServiceCard 
                  key={service.id} 
                  service={service} 
                  onClick={handleSelectService}
                />
              ))}
            </div>
          </main>
        </>
      )}
      
      {currentScreen === 'details' && selectedService && (
        <ServiceDetails 
          service={selectedService}
          onBack={handleBack}
          onBook={handleBook}
        />
      )}
      
      {currentScreen === 'form' && selectedService && (
        <RequestForm
          service={selectedService}
          onBack={handleBack}
          onSubmit={handleFormSubmit}
        />
      )}
      
      {currentScreen === 'success' && selectedService && (
        <SuccessScreen
          requestCode={generatedCode}
          service={selectedService}
          onNewRequest={handleNewRequest}
        />
      )}
    </div>
  );
}

export default App;