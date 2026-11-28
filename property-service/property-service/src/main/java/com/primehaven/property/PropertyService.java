
package com.primehaven.property;

import java.util.List;

import org.springframework.stereotype.Service;

@Service
public class PropertyService {

    private final PropertyRepository propertyRepository;

    public PropertyService(PropertyRepository propertyRepository) {
        this.propertyRepository = propertyRepository;
    }

    // Get all properties
    public List<Property> getAllProperties() {
        return propertyRepository.findAll();
    }

    // Get property by ID
    public Property getPropertyById(Long id) {
        return propertyRepository.findById(id).orElse(null);
    }

    // Add new property
    public Property addProperty(Property property) {

        property.setId(null);

        // Set default status if not provided
        if (property.getStatus() == null ||
                property.getStatus().isBlank()) {
            property.setStatus("AVAILABLE");
        }

        return propertyRepository.save(property);
    }

    // Update property
    public Property updateProperty(Long id, Property updatedProperty) {

        Property existingProperty = getPropertyById(id);

        if (existingProperty == null) {
            return null;
        }

        existingProperty.setTitle(updatedProperty.getTitle());
        existingProperty.setLocation(updatedProperty.getLocation());
        existingProperty.setPrice(updatedProperty.getPrice());
        existingProperty.setType(updatedProperty.getType());
        existingProperty.setStatus(updatedProperty.getStatus());

        return propertyRepository.save(existingProperty);
    }

    // Delete property
    public String deleteProperty(Long id) {

        if (!propertyRepository.existsById(id)) {
            return "Property not found";
        }

        propertyRepository.deleteById(id);

        return "Property deleted successfully";
    }
}
