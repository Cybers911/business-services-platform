package com.businessservices.platform.service;

import com.businessservices.platform.entity.Service;
import com.businessservices.platform.repository.ServiceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.util.Arrays;

@Component
public class DataInitializationService implements CommandLineRunner {

    @Autowired
    private ServiceRepository serviceRepository;

    @Override
    public void run(String... args) throws Exception {
        if (serviceRepository.count() == 0) {
            initializeServices();
        }
    }

    private void initializeServices() {
        Service webDev = new Service(
            "Custom Web Development",
            "Professional web applications tailored to your business needs",
            "Our custom web development service provides end-to-end solutions for businesses of all sizes. We specialize in modern technologies including React, Angular, Vue.js for frontend and Spring Boot, Node.js, Python for backend development. Our team ensures responsive design, optimal performance, and scalable architecture that grows with your business.",
            Service.ServiceCategory.SOFTWARE_DEVELOPMENT,
            new BigDecimal("5000.00"),
            Service.PricingModel.PROJECT_BASED
        );
        webDev.setFeatures(Arrays.asList(
            "Responsive Design", "Modern UI/UX", "Database Integration", 
            "API Development", "Cloud Deployment", "Performance Optimization"
        ));

        Service mobileDev = new Service(
            "Mobile App Development",
            "Native and cross-platform mobile applications",
            "Transform your business with powerful mobile applications. We develop both native iOS/Android apps and cross-platform solutions using React Native and Flutter. Our mobile apps feature intuitive interfaces, offline capabilities, push notifications, and seamless integration with your existing systems.",
            Service.ServiceCategory.SOFTWARE_DEVELOPMENT,
            new BigDecimal("8000.00"),
            Service.PricingModel.PROJECT_BASED
        );
        mobileDev.setFeatures(Arrays.asList(
            "iOS & Android Development", "Cross-platform Solutions", "Push Notifications",
            "Offline Functionality", "App Store Deployment", "Analytics Integration"
        ));

        Service cybersecurity = new Service(
            "Cybersecurity Assessment",
            "Comprehensive security audits and vulnerability assessments",
            "Protect your business with our comprehensive cybersecurity services. We conduct thorough security assessments, penetration testing, and vulnerability analysis to identify and address potential threats. Our experts provide detailed reports with actionable recommendations to strengthen your security posture.",
            Service.ServiceCategory.CYBERSECURITY,
            new BigDecimal("3000.00"),
            Service.PricingModel.PROJECT_BASED
        );
        cybersecurity.setFeatures(Arrays.asList(
            "Vulnerability Assessment", "Penetration Testing", "Security Audits",
            "Compliance Review", "Risk Analysis", "Security Training"
        ));

        Service cloudSecurity = new Service(
            "Cloud Security Solutions",
            "Secure cloud infrastructure and data protection",
            "Ensure your cloud infrastructure is secure and compliant with industry standards. We provide cloud security architecture, data encryption, access management, and continuous monitoring solutions for AWS, Azure, and Google Cloud platforms.",
            Service.ServiceCategory.CYBERSECURITY,
            new BigDecimal("4500.00"),
            Service.PricingModel.SUBSCRIPTION
        );
        cloudSecurity.setFeatures(Arrays.asList(
            "Cloud Architecture Security", "Data Encryption", "Access Management",
            "Continuous Monitoring", "Compliance Management", "Incident Response"
        ));

        Service consulting = new Service(
            "IT Strategy Consulting",
            "Strategic technology planning and digital transformation",
            "Navigate your digital transformation journey with expert guidance. Our IT strategy consulting helps businesses align technology with business objectives, optimize processes, and implement scalable solutions that drive growth and efficiency.",
            Service.ServiceCategory.CONSULTING,
            new BigDecimal("200.00"),
            Service.PricingModel.HOURLY
        );
        consulting.setFeatures(Arrays.asList(
            "Digital Transformation", "Technology Roadmap", "Process Optimization",
            "Vendor Selection", "Risk Assessment", "ROI Analysis"
        ));

        Service maintenance = new Service(
            "Application Maintenance & Support",
            "Ongoing support and maintenance for your applications",
            "Keep your applications running smoothly with our comprehensive maintenance and support services. We provide bug fixes, security updates, performance optimization, and feature enhancements to ensure your systems remain reliable and up-to-date.",
            Service.ServiceCategory.MAINTENANCE,
            new BigDecimal("150.00"),
            Service.PricingModel.HOURLY
        );
        maintenance.setFeatures(Arrays.asList(
            "Bug Fixes", "Security Updates", "Performance Monitoring",
            "Feature Enhancements", "24/7 Support", "Backup Management"
        ));

        serviceRepository.saveAll(Arrays.asList(webDev, mobileDev, cybersecurity, cloudSecurity, consulting, maintenance));
    }
}
