import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Calendar, Users, CreditCard } from 'lucide-react';
import { useBooking } from '../../context/BookingContext';
import { CITIES } from '../../config/Constants';
import { validateSearchForm } from '../../utils/validators';
import Button from '../../components/common/Button';
import Select from '../../components/common/Select';
import Input from '../../components/common/Input';

const Home = () => {
  const navigate = useNavigate();
  const { setSearchData } = useBooking();
  const [searchForm, setSearchForm] = useState({
    from: '',
    to: '',
    date: ''
  });
  const [errors, setErrors] = useState({});

  const cityOptions = CITIES.map(city => ({ value: city, label: city }));

  const handleInputChange = (field, value) => {
    setSearchForm(prev => ({
      ...prev,
      [field]: value
    }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const handleSearch = () => {
    const validation = validateSearchForm(searchForm);
    
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setSearchData(searchForm);
    navigate('/search-results');
  };

  const availableToCities = cityOptions.filter(city => city.value !== searchForm.from);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-white mb-4">BusBook</h1>
          <p className="text-xl text-white/90">Aasaan aur tez bus ticket booking</p>
        </div>

        {/* Search Card */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 shadow-2xl border border-white/20">
            <div className="grid md:grid-cols-4 gap-6">
              {/* From */}
              <Select
                label="From"
                value={searchForm.from}
                onChange={(e) => handleInputChange('from', e.target.value)}
                options={cityOptions}
                placeholder="Select City"
                error={errors.from}
                icon={<MapPin size={18} />}
                required
              />

              {/* To */}
              <Select
                label="To"
                value={searchForm.to}
                onChange={(e) => handleInputChange('to', e.target.value)}
                options={availableToCities}
                placeholder="Select City"
                error={errors.to}
                icon={<MapPin size={18} />}
                required
              />

              {/* Date */}
              <Input
                label="Date"
                type="date"
                value={searchForm.date}
                onChange={(e) => handleInputChange('date', e.target.value)}
                error={errors.date}
                icon={<Calendar size={18} />}
                min={new Date().toISOString().split('T')[0]}
                required
              />

              {/* Search Button */}
              <div className="space-y-2">
                <label className="text-transparent">Search</label>
                <Button
                  onClick={handleSearch}
                  variant="secondary"
                  size="large"
                  icon={<Search size={20} />}
                  className="w-full"
                >
                  Search Buses
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8 mt-16 max-w-4xl mx-auto">
          <div className="text-center text-white">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search size={32} />
            </div>
            <h3 className="text-xl font-bold mb-2">Easy Search</h3>
            <p className="text-white/80">Quickly find buses between cities</p>
          </div>
          <div className="text-center text-white">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users size={32} />
            </div>
            <h3 className="text-xl font-bold mb-2">Seat Selection</h3>
            <p className="text-white/80">Choose your preferred seats</p>
          </div>
          <div className="text-center text-white">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <CreditCard size={32} />
            </div>
            <h3 className="text-xl font-bold mb-2">Secure Payment</h3>
            <p className="text-white/80">Safe and secure transactions</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;