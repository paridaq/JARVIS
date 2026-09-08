package auth_service.service.controller;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.google.api.services.gmail.Gmail;

import auth_service.service.services.GmailService;

@RestController
@RequestMapping("api/gmail")
public class GmailController {
    @Autowired
    private GmailService gmailService;

    @GetMapping("/profile")
    public void getProfile(Authentication authentication) throws Exception{
        String email = authentication.getName();
        Gmail gmail = gmailService.getGmailClient(email);
        String gemail =  gmail.users().getProfile("me").execute().getEmailAddress();

         Gmail.Users.Messages.List request = gmail.users().messages().list("me").setQ("is:unread").setMaxResults(10L);
        System.out.println(request);

    }



}
