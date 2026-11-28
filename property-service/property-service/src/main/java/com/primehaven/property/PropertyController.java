
package com.primehaven.property;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/properties")
public class PropertyController {

    private final PropertyService propertyService;

    public PropertyController(PropertyService propertyService) {
        this.propertyService = propertyService;
    }

    // GET: Get all properties
    @GetMapping
    public ResponseEntity<List<Property>> getAllProperties() {
        return ResponseEntity.ok(propertyService.getAllProperties());
    }

    // GET: Get property by ID
    @GetMapping("/{id}")
    public ResponseEntity<Property> getPropertyById(@PathVariable Long id) {

        Property property = propertyService.getPropertyById(id);

        if (property == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(property);
    }

    // POST: Add new property
    @PostMapping
    public ResponseEntity<Property> addProperty(@RequestBody Property property) {

        Property savedProperty = propertyService.addProperty(property);

        return ResponseEntity.status(HttpStatus.CREATED).body(savedProperty);
    }

    // PUT: Update property
    @PutMapping("/{id}")
    public ResponseEntity<Property> updateProperty(
            @PathVariable Long id,
            @RequestBody Property property) {

        Property updatedProperty = propertyService.updateProperty(id, property);

        if (updatedProperty == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(updatedProperty);
    }

    // DELETE: Delete property
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteProperty(@PathVariable Long id) {

        String result = propertyService.deleteProperty(id);

        if (result.equals("Property not found")) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(result);
    }
}
