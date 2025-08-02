import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Clock, ArrowRight } from 'lucide-react';
import { useBooking } from '../../context/BookingContext';
import { SAMPLE_BUSES } from '../../config/Constants';
import Button from '../../components/common/Button';

const SearchResults = () => {
  const navigate = useNavigate();
  const { searchData, selectBus } = useBooking();

  const handleSelectBus = (bus) => {
    selectBus(bus);
    navigate('/seat-selection');
  };

  const handleBack = () => {
    navigate('/');
  };

  if (!searchData) {
    navigate('/');
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Button
            onClick={handleBack}
            variant="ghost"
            size="small"
          >
            ← Back to Search
          </Button>
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-800">Available Buses</h1>
            <p className="text-gray-600">
              {searchData.from} → {searchData.to} | {new Date(searchData.date).toLocaleDateString()}
            </p>
          </div>
          <div></div>
        </div>

        {/* Bus List */}
        <div className="space-y-6 max-w-4xl mx-auto">
          {SAMPLE_BUSES.map(bus => (
            <div key={bus.id} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200">
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-2xl font-bold text-gray-800">{bus.name}</h3>
                      <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                        {bus.type}
                      </span>
                    </div>
                    
                    <div className="grid md:grid-cols-4 gap-6">
                      {/* Time & Route */}
                      <div className="md:col-span-2">
                        <div className="flex items-center gap-4">
                          <div className="text-center">
                            <div className="text-2xl font-bold text-gray-800">{bus.departure}</div>
                            <div className="text-sm text-gray-600">{bus.from}</div>
                          </div>
                          <div className="flex-1 flex items-center">
                            <div className="w-full border-t-2 border-dashed border-gray-300 relative">
                              <ArrowRight className="absolute -top-3 left-1/2 transform -translate-x-1/2 text-gray-400" size={20} />
                            </div>
                          </div>
                          <div className="text-center">
                            <div className="text-2xl font-bold text-gray-800">{bus.arrival}</div>
                            <div className="text-sm text-gray-600">{bus.to}</div>
                          </div>
                        </div>
                        <div className="text-center mt-2">
                          <span className="text-sm text-gray-500 flex items-center justify-center gap-1">
                            <Clock size={16} />
                            {bus.duration}
                          </span>
                        </div>
                      </div>

                      {/* Seats & Price */}
                      <div className="text-center">
                        <div className="text-green-600 font-medium">
                          {bus.available} seats available
                        </div>
                        <div className="text-sm text-gray-500">of {bus.seats} total</div>
                      </div>

                      <div className="text-center">
                        <div className="text-3xl font-bold text-gray-800">
                          Rs. {bus.price.toLocaleString()}
                        </div>
                        <Button
                          onClick={() => handleSelectBus(bus)}
                          variant="primary"
                          className="w-full mt-2"
                        >
                          Select Seats
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SearchResults;