package com.example.todobackend.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Profile;
import org.springframework.core.io.Resource;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.ViewControllerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;
import org.springframework.web.servlet.resource.PathResourceResolver;

import java.io.IOException;

/**
 * Web configuration for serving SPA frontend (Angular/Vue.js) and static resources.
 * Feature 15: Production Configuration
 * Only active in production profile to avoid conflicts in development.
 * Supports both Angular and Vue.js Single Page Applications.
 */
@Configuration
@Profile("prod")
public class WebConfig implements WebMvcConfigurer {

    /**
     * Configure resource handlers for static content and SPA routing support.
     * This ensures that frontend routes (Angular/Vue.js) work correctly when deployed as a single JAR.
     * Both frameworks use client-side routing that requires fallback to index.html.
     */
    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        // Serve static resources for frontend SPA (Angular/Vue.js)
        registry.addResourceHandler("/**")
                .addResourceLocations("classpath:/static/")
                .setCachePeriod(31556926) // 1 year cache for production
                .resourceChain(true)
                .addResolver(new PathResourceResolver() {
                    @Override
                    protected Resource getResource(String resourcePath, Resource location) throws IOException {
                        Resource requestedResource = location.createRelative(resourcePath);
                        
                        // If the requested resource exists and is readable, serve it
                        if (requestedResource.exists() && requestedResource.isReadable()) {
                            return requestedResource;
                        }
                        
                        // For SPA routing: if resource doesn't exist, fallback to index.html
                        // This enables client-side routing to work properly for both Angular and Vue.js
                        return location.createRelative("index.html");
                    }
                });
        
        // Explicitly handle common static file types with appropriate caching
        registry.addResourceHandler("/assets/**")
                .addResourceLocations("classpath:/static/assets/")
                .setCachePeriod(31556926); // 1 year cache for assets
        
        registry.addResourceHandler("/*.js", "/*.css", "/*.ico", "/*.png", "/*.jpg", "/*.svg")
                .addResourceLocations("classpath:/static/")
                .setCachePeriod(31556926); // 1 year cache for build artifacts
    }

    /**
     * Add view controllers for SPA routing support.
     * Ensures that the root path serves the frontend application (Angular/Vue.js).
     */
    @Override
    public void addViewControllers(ViewControllerRegistry registry) {
        // Forward root requests to index.html
        registry.addViewController("/")
                .setViewName("forward:/index.html");
        
        // Forward common frontend routes to index.html (works for both Angular and Vue.js)
        registry.addViewController("/active")
                .setViewName("forward:/index.html");
        
        registry.addViewController("/completed")
                .setViewName("forward:/index.html");
    }
}