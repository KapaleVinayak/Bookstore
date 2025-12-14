package com.vinayak.responsewrapper;
import org.springframework.stereotype.Component;


import lombok.Data;

@Data


@Component
public class MyResponseWrapper {
	 private String message;
	    private Object data;
}
