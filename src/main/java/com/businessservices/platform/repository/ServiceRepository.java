package com.businessservices.platform.repository;

import com.businessservices.platform.entity.Service;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface ServiceRepository extends JpaRepository<Service, Long> {
    List<Service> findByCategory(Service.ServiceCategory category);
    List<Service> findByNameContainingIgnoreCase(String name);
}
