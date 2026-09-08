package auth_service.service.services;


import lombok.Value;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;
import org.springframework.web.client.RestClient;

import java.util.Map;

@Service
public class GoogleTokenService {

    private  RestClient restClient;

    private String  client_id = "";

    private String client_secret = "";


    public GoogleTokenService(RestClient.Builder builder){
        this.restClient = builder.build();

    }
    public String refreshAccesToken(String refreshToken){
        MultiValueMap<String,String> form = new LinkedMultiValueMap<>();

        form.add("client_id",client_id);
        form.add("client_secret",client_secret);
        form.add("refresh_token",refreshToken);
        form.add("grant_type","refresh_token");
        Map response = restClient.post()
                .uri("https://oauth2.googleapis.com/token")
                .contentType(MediaType.APPLICATION_FORM_URLENCODED)
                .body(form)
                .retrieve()
                .body(Map.class);

        return (String) response.get("access_token");
    }

}