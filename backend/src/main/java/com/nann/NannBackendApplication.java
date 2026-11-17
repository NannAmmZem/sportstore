package com.nann;

import com.nann.config.BakongProperties;
import com.nann.config.PaywayProperties;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.context.properties.EnableConfigurationProperties;

@SpringBootApplication
@EnableConfigurationProperties({BakongProperties.class, PaywayProperties.class})
public class NannBackendApplication {

	public static void main(String[] args) {
		SpringApplication.run(NannBackendApplication.class, args);
	}

}
