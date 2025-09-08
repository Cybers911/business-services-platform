import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { apiService } from '../services/api';
import { Service } from '../types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Code, Shield, Users, Zap, ArrowRight } from 'lucide-react';

const Services: React.FC = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const data = await apiService.getServices();
        setServices(data);
      } catch (error) {
        console.error('Failed to fetch services:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'SOFTWARE_DEVELOPMENT':
        return <Code className="h-6 w-6" />;
      case 'CYBERSECURITY':
        return <Shield className="h-6 w-6" />;
      case 'CONSULTING':
        return <Users className="h-6 w-6" />;
      case 'MAINTENANCE':
        return <Zap className="h-6 w-6" />;
      default:
        return <Code className="h-6 w-6" />;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'SOFTWARE_DEVELOPMENT':
        return 'text-blue-600';
      case 'CYBERSECURITY':
        return 'text-red-600';
      case 'CONSULTING':
        return 'text-green-600';
      case 'MAINTENANCE':
        return 'text-purple-600';
      default:
        return 'text-blue-600';
    }
  };

  const formatCategoryName = (category: string) => {
    return category.replace('_', ' ').toLowerCase().replace(/\b\w/g, l => l.toUpperCase());
  };

  const formatPricingModel = (model: string) => {
    return model.replace('_', ' ').toLowerCase().replace(/\b\w/g, l => l.toUpperCase());
  };

  const filteredServices = selectedCategory === 'ALL' 
    ? services 
    : services.filter(service => service.category === selectedCategory);

  const categories = [
    { value: 'ALL', label: 'All Services' },
    { value: 'SOFTWARE_DEVELOPMENT', label: 'Software Development' },
    { value: 'CYBERSECURITY', label: 'Cybersecurity' },
    { value: 'CONSULTING', label: 'Consulting' },
    { value: 'MAINTENANCE', label: 'Maintenance' }
  ];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
          <p className="mt-4 text-gray-600">Loading services...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Our Services
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive technology solutions designed to help your business thrive in the digital age
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <Button
              key={category.value}
              variant={selectedCategory === category.value ? "default" : "outline"}
              onClick={() => setSelectedCategory(category.value)}
              className="mb-2"
            >
              {category.label}
            </Button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service) => (
            <Card key={service.id} className="hover:shadow-lg transition-shadow h-full flex flex-col">
              <CardHeader>
                <div className={`flex items-center space-x-3 ${getCategoryColor(service.category)}`}>
                  {getCategoryIcon(service.category)}
                  <Badge variant="secondary">
                    {formatCategoryName(service.category)}
                  </Badge>
                </div>
                <CardTitle className="text-xl">{service.name}</CardTitle>
                <CardDescription className="text-gray-600">
                  {service.description}
                </CardDescription>
              </CardHeader>
              
              <CardContent className="flex-grow flex flex-col justify-between">
                <div>
                  <div className="mb-4">
                    <h4 className="font-semibold text-sm text-gray-700 mb-2">Key Features:</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      {service.features.slice(0, 3).map((feature, index) => (
                        <li key={index} className="flex items-center">
                          <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mr-2"></span>
                          {feature}
                        </li>
                      ))}
                      {service.features.length > 3 && (
                        <li className="text-blue-600 text-xs">
                          +{service.features.length - 3} more features
                        </li>
                      )}
                    </ul>
                  </div>
                </div>

                <div className="mt-auto">
                  <div className="flex justify-between items-center mb-4">
                    <div>
                      <span className="text-2xl font-bold text-gray-900">
                        ${service.basePrice.toLocaleString()}
                      </span>
                      <span className="text-sm text-gray-500 ml-1">
                        {service.pricingModel === 'HOURLY' ? '/hour' : 
                         service.pricingModel === 'SUBSCRIPTION' ? '/month' : 
                         service.pricingModel === 'PROJECT_BASED' ? '/project' : ''}
                      </span>
                    </div>
                    <Badge variant="outline">
                      {formatPricingModel(service.pricingModel)}
                    </Badge>
                  </div>
                  
                  <Link to={`/services/${service.id}`}>
                    <Button className="w-full">
                      Learn More
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredServices.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No services found in this category.</p>
          </div>
        )}

        {/* CTA Section */}
        <div className="mt-16 bg-blue-600 rounded-lg p-8 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">
            Need a Custom Solution?
          </h2>
          <p className="text-xl mb-6 max-w-2xl mx-auto">
            Don't see exactly what you're looking for? We specialize in creating tailored solutions for unique business needs.
          </p>
          <Link to="/contact">
            <Button size="lg" className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold">
              Contact Us for Custom Quote
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Services;
