package com.primehaven.inquiry;

import java.util.Map;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@FeignClient(
    name = "PROPERTY-SERVICE",
    configuration = FeignClientConfig.class
)
public interface PropertyClient {

    @GetMapping("/properties/{id}")
    Map<String, Object> getPropertyById(
            @PathVariable("id") Long id
    );
}