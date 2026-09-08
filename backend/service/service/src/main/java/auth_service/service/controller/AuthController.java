package auth_service.service.controller;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.client.OAuth2AuthorizedClient;
import org.springframework.security.oauth2.client.annotation.RegisteredOAuth2AuthorizedClient;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import auth_service.service.dto.UserDataDto;
import auth_service.service.model.User;
import auth_service.service.repository.UserRepository;

@RestController
@RequestMapping("/oauth2")
@CrossOrigin(
        origins = "http://localhost:5173",
        allowCredentials = "true"
)
public class AuthController {

    @Autowired
    private  UserRepository userRepository;


     UserDataDto userDataDto = new UserDataDto();

    @GetMapping("/me")
    public ResponseEntity<UserDataDto> authentication(@AuthenticationPrincipal OAuth2User user, @RegisteredOAuth2AuthorizedClient("google") OAuth2AuthorizedClient authorizedClient){
        if (user == null) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Authentication required");
        }
        System.out.println(user.getAttributes());
//        return Map.of(
//                "name", user.getAttribute("name"),
//                "email", user.getAttribute("email")
//        );
        String email = user.getAttribute("email");
        User userr = userRepository.findByEmail(email).orElse(new User());
        userr.setEmail(email);

        userr.setName(user.getAttribute("name"));
        String accessToken = authorizedClient.getAccessToken().getTokenValue();
        String refreshToken = authorizedClient.getRefreshToken() != null
            ? authorizedClient.getRefreshToken().getTokenValue()
            : userr.getRefresh_token();
        userr.setAccess_token(accessToken);
        userr.setRefresh_token(refreshToken);
        userRepository.save(userr);
        UserDataDto userdto = new UserDataDto();
        userdto.setEmail(email);
        userdto.setName(user.getAttribute("name"));
        return ResponseEntity.ok(userdto);

    }
//     @GetMapping("/token")
//    public Map<String, String> token(@RegisteredOAuth2AuthorizedClient("google") OAuth2AuthorizedClient authorizedClient){
//        String accessToken = authorizedClient.getAccessToken().getTokenValue();
//        String refreshToken = authorizedClient.getRefreshToken() != null
//                ? authorizedClient.getRefreshToken().getTokenValue()
//                : "";
//
//        System.out.println("accesstoken=" + accessToken);
//        System.out.println("refreshtoken=" + refreshToken);
//
//        return Map.of(
//                "accessToken", accessToken,
//                "refreshToken", refreshToken
//        );
//     }


}
