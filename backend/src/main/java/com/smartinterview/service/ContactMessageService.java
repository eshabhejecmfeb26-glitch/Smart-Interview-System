package com.smartinterview.service;

import com.smartinterview.dto.ContactMessageDTO;
import com.smartinterview.entity.ContactMessage;
import com.smartinterview.repository.ContactMessageRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ContactMessageService {

    private final ContactMessageRepository messageRepository;

    public List<ContactMessageDTO> getAllMessages() {
        return messageRepository.findAll().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public ContactMessageDTO getMessageById(Integer id) {
        ContactMessage message = messageRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Message not found"));
        return convertToDTO(message);
    }

    public ContactMessageDTO createMessage(ContactMessageDTO messageDTO) {
        ContactMessage message = new ContactMessage();
        message.setName(messageDTO.getName());
        message.setEmail(messageDTO.getEmail());
        message.setSubject(messageDTO.getSubject());
        message.setMessage(messageDTO.getMessage());

        ContactMessage savedMessage = messageRepository.save(message);
        return convertToDTO(savedMessage);
    }

    public void deleteMessage(Integer id) {
        if (!messageRepository.existsById(id)) {
            throw new RuntimeException("Message not found");
        }
        messageRepository.deleteById(id);
    }

    private ContactMessageDTO convertToDTO(ContactMessage message) {
        ContactMessageDTO dto = new ContactMessageDTO();
        dto.setMessageId(message.getMessageId());
        dto.setName(message.getName());
        dto.setEmail(message.getEmail());
        dto.setSubject(message.getSubject());
        dto.setMessage(message.getMessage());
        dto.setCreatedAt(message.getCreatedAt());
        return dto;
    }
}
