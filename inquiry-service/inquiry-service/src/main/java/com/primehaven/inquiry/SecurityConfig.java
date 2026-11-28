
package com.primehaven.inquiry;

import java.nio.charset.StandardCharsets;
import java.util.List;

import javax.crypto.SecretKey;
import javax.crypto.spec.SecretKeySpec;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.security.oauth2.jwt.JwtDecoder;
import org.springframework.security.oauth2.jwt.NimbusJwtDecoder;
import org.springframework.security.oauth2.server.resource.authentication.JwtAuthenticationConverter;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
public class SecurityConfig {

    @Value("${jwt.secret}")
    private String jwtSecret;

    // Same secret as Auth Service
    @Bean
    public SecretKey jwtSecretKey() {
        return new SecretKeySpec(
                jwtSecret.getBytes(StandardCharsets.UTF_8),
                "HmacSHA256"
        );
    }

    // Validate JWT using HS256
    @Bean
    public JwtDecoder jwtDecoder(SecretKey jwtSecretKey) {
        return NimbusJwtDecoder
                .withSecretKey(jwtSecretKey)
                .macAlgorithm(MacAlgorithm.HS256)
                .build();
    }

    // Convert JWT role claim into Spring Security authority
    @Bean
    public JwtAuthenticationConverter jwtAuthenticationConverter() {

        JwtAuthenticationConverter converter =
                new JwtAuthenticationConverter();

        converter.setJwtGrantedAuthoritiesConverter(jwt -> {

            String role = jwt.getClaimAsString("role");

            if (role == null || role.isBlank()) {
                return List.of();
            }

            return List.of(
                    new SimpleGrantedAuthority("ROLE_" + role)
            );
        });

        return converter;
    }

    // Role-based authorization
    @Bean
    public SecurityFilterChain securityFilterChain(
            HttpSecurity http,
            JwtAuthenticationConverter converter) throws Exception {

        http
            .csrf(csrf -> csrf.disable())

            .authorizeHttpRequests(auth -> auth

                // Allow CORS preflight requests
                .requestMatchers(HttpMethod.OPTIONS, "/**")
                .permitAll()

                // CLIENT and ADMIN can schedule visits
                .requestMatchers(
                    HttpMethod.POST,
                    "/inquiries/*/schedule-visit"
                )
                .hasAnyRole("CLIENT", "ADMIN")

                // CLIENT and ADMIN can create inquiries
                .requestMatchers(
                    HttpMethod.POST,
                    "/inquiries"
                )
                .hasAnyRole("CLIENT", "ADMIN")

                // AGENT and ADMIN can view inquiries
                .requestMatchers(
                    HttpMethod.GET,
                    "/inquiries/**"
                )
                .hasAnyRole("AGENT", "ADMIN")

                // AGENT and ADMIN can update inquiries
                .requestMatchers(
                    HttpMethod.PUT,
                    "/inquiries/**"
                )
                .hasAnyRole("AGENT", "ADMIN")

                // Only ADMIN can delete inquiries
                .requestMatchers(
                    HttpMethod.DELETE,
                    "/inquiries/**"
                )
                .hasRole("ADMIN")

                // Deny all other requests
                .anyRequest().denyAll()
            )

            .oauth2ResourceServer(oauth2 ->
                oauth2.jwt(jwt ->
                    jwt.jwtAuthenticationConverter(converter)
                )
            );

        return http.build();
    }
}
