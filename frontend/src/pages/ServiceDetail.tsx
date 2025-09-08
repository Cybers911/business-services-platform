import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { apiService } from '../services/api';
import { Service } from '../types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Code, Shield, Users, Zap, ArrowLeft, CheckCircle, DollarSign } from 'lucide-react';

const ServiceDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [service, setService] = useState<Service | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchService = async () => {
      if (!id) return;
      
      try {
        const data = await apiService.getService(parseInt(id));
        setService(data);
      } catch (error) {
        console.error('Failed to fetch service:', error);
        setError('Failed to load service details');
      } finally {
        setLoading(false);
      }
    };

    fetchService();
  }, [id]);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'SOFTWARE_DEVELOPMENT':
        return <Code className="h-8 w-8" />;
      case 'CYBERSECURITY':
        return <Shield className="h-8 w-8" />;
      case 'CONSULTING':
        return <Users className="h-8 w-8" />;
      case 'MAINTENANCE':
        return <Zap className="h-8 w-8" />;
      default:
        return <Code className="h-8 w-8" />;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'SOFTWARE_DEVELOPMENT':
        return 'text-blue-600 bg-blue-50';
      case 'CYBERSECURITY':
        return 'text-red-600 bg-red-50';
      case 'CONSULTING':
        return 'text-green-600 bg-green-50';
      case 'MAINTENANCE':
        return 'text-purple-600 bg-purple-50';
      default:
        return 'text-blue-600 bg-blue-50';
    }
  };

  const formatCategoryName = (category: string) => {
    return category.replace('_', ' ').toLowerCase().replace(/\b\w/g, l => l.toUpperCase());
  };

  const formatPricingModel = (model: string) => {
    return model.replace('_', ' ').toLowerCase().replace(/\b\w/g, l => l.toUpperCase());
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
          <p className="mt-4 text-gray-600">Loading service details...</p>
        </div>
      </div>
    );
  }

  if (error || !service) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 text-lg mb-4">{error || 'Service not found'}</p>
          <Link to="/services">
            <Button>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Services
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <div className="mb-8">
          <Link to="/services">
            <Button variant="outline" className="flex items-center">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Services
            </Button>
          </Link>
        </div>

        {/* Service Header */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center space-x-4">
              <div className={`p-3 rounded-lg ${getCategoryColor(service.category)}`}>
                {getCategoryIcon(service.category)}
              </div>
              <div>
                <Badge variant="secondary" className="mb-2">
                  {formatCategoryName(service.category)}
                </Badge>
                <h1 className="text-3xl font-bold text-gray-900">{service.name}</h1>
                <p className="text-xl text-gray-600 mt-2">{service.description}</p>
              </div>
            </div>
          </div>

          {/* Pricing */}
          <div className="bg-gray-50 rounded-lg p-6 mb-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <DollarSign className="h-6 w-6 text-green-600" />
                <div>
                  <span className="text-3xl font-bold text-gray-900">
                    ${service.basePrice.toLocaleString()}
                  </span>
                  <span className="text-lg text-gray-500 ml-2">
                    {service.pricingModel === 'HOURLY' ? 'per hour' : 
                     service.pricingModel === 'SUBSCRIPTION' ? 'per month' : 
                     service.pricingModel === 'PROJECT_BASED' ? 'per project' : 
                     'fixed price'}
                  </span>
                </div>
              </div>
              <Badge variant="outline" className="text-lg px-4 py-2">
                {formatPricingModel(service.pricingModel)}
              </Badge>
            </div>
          </div>

          {/* Description */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Service Overview</h2>
            <p className="text-gray-700 leading-relaxed text-lg">
              {service.fullDescription}
            </p>
          </div>

          {/* Features */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">What's Included</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {service.features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                  <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                  <span className="text-gray-700">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="bg-blue-600 rounded-lg p-6 text-center text-white">
            <h3 className="text-2xl font-bold mb-4">Ready to Get Started?</h3>
            <p className="text-lg mb-6">
              Contact us today to discuss your project requirements and get a detailed quote.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button size="lg" className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold">
                  Request Quote
                </Button>
              </Link>
              <Link to="/contact">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
                  Schedule Consultation
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Related Services */}
        <Card>
          <CardHeader>
            <CardTitle>Need More Information?</CardTitle>
            <CardDescription>
              Explore our other services or contact us for a custom solution
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/services" className="flex-1">
                <Button variant="outline" className="w-full">
                  View All Services
                </Button>
              </Link>
              <Link to="/about" className="flex-1">
                <Button variant="outline" className="w-full">
                  About Our Company
                </Button>
              </Link>
              <Link to="/contact" className="flex-1">
                <Button className="w-full">
                  Contact Us
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ServiceDetail;
