package auth_service.service.services;


import auth_service.service.model.User;
import auth_service.service.repository.UserRepository;
import com.google.api.client.auth.oauth2.BearerToken;
import com.google.api.client.auth.oauth2.Credential;
import com.google.api.client.googleapis.javanet.GoogleNetHttpTransport;
import com.google.api.client.http.HttpTransport;
import com.google.api.client.json.gson.GsonFactory;
import com.google.api.services.gmail.Gmail;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.google.api.client.json.JsonFactory;

import java.util.Optional;

@Service
public class GmailService {
    @Autowired
    private UserRepository userRepository;
    @Autowired
    private GoogleTokenService googleTokenService;

    public String getValidAccessToken(Long userid){


        User user = userRepository.findById(userid).orElseThrow();

        String newAccessToken = googleTokenService.refreshAccesToken(user.getRefresh_token());

        user.setAccess_token(newAccessToken);
        userRepository.save(user);
        return newAccessToken;
    }
    public Gmail getGmailClient(String email) throws Exception{
        User user = userRepository.findByEmail(email).orElseThrow(()-> new RuntimeException("user not found"));
         String refreshtoken = user.getRefresh_token();
         String newAccessToken = googleTokenService.refreshAccesToken(refreshtoken);
         user.setAccess_token(newAccessToken);
         userRepository.save(user);
        Credential credential = new Credential.Builder(BearerToken.authorizationHeaderAccessMethod()).build().setAccessToken(newAccessToken);

        HttpTransport httpTransport =
                GoogleNetHttpTransport.newTrustedTransport();


        JsonFactory jsonFactory =
                GsonFactory.getDefaultInstance();

        return new Gmail.Builder(
                httpTransport,
                jsonFactory,
                credential
        )
                .setApplicationName("My Gmail App")
                .build();
    }

}
