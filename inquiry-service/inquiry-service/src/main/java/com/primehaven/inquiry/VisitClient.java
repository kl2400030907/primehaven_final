
package com.primehaven.inquiry;

import java.util.Map;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

@FeignClient(
    name = "VISIT-SERVICE",
    configuration = FeignClientConfig.class
)
public interface VisitClient {

    @PostMapping("/visits")
    Map<String, Object> createVisit(
            @RequestBody Map<String, Object> visit
    );
}
