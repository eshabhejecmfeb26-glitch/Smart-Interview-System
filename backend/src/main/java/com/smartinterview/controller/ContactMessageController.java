package com.smartinterview.controller;

import com.smartinterview.dto.ApiResponse;
import com.smartinterview.dto.ContactMessageDTO;
import com.smartinterview.service.ContactMessageService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/contact")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class ContactMessageController {

    private final ContactMessageService messageService;

    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<List<ContactMessageDTO>>> getAllMessages() {
        List<ContactMessageDTO> messages = messageService.getAllMessages();
        return ResponseEntity.ok(ApiResponse.success(messages));
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<ContactMessageDTO>> getMessageById(@PathVariable Integer id) {
        ContactMessageDTO message = messageService.getMessageById(id);
        return ResponseEntity.ok(ApiResponse.success(message));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<ContactMessageDTO>> createMessage(@RequestBody ContactMessageDTO messageDTO) {
        ContactMessageDTO message = messageService.createMessage(messageDTO);
        return ResponseEntity.ok(ApiResponse.success("Message sent successfully", message));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<Void>> deleteMessage(@PathVariable Integer id) {
        messageService.deleteMessage(id);
        return ResponseEntity.ok(ApiResponse.success("Message deleted successfully", null));
    }
}
