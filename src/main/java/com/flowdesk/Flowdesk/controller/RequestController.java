package com.flowdesk.Flowdesk.controller;

import com.flowdesk.Flowdesk.entity.Request;
import com.flowdesk.Flowdesk.entity.User;
import com.flowdesk.Flowdesk.service.RequestService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/requests")
@CrossOrigin(origins = "*")
public class RequestController {

    @Autowired
    private RequestService requestService;

    // Employee submits a new request
    @PostMapping("/create")
    public ResponseEntity<Request> createRequest(@RequestBody Request request) {
        Request createdRequest = requestService.createRequest(request);
        return ResponseEntity.ok(createdRequest);
    }

    // Get all requests
    @GetMapping("/all")
    public ResponseEntity<List<Request>> getAllRequests() {
        List<Request> requests = requestService.getAllRequests();
        return ResponseEntity.ok(requests);
    }

    // Get requests by employee
    @GetMapping("/user/{userId}")
    public ResponseEntity<List<Request>> getRequestsByUser(@PathVariable Long userId) {
        User user = new User();
        user.setId(userId);
        List<Request> requests = requestService.getRequestsByUser(user);
        return ResponseEntity.ok(requests);
    }

    // Get requests by status (Approved, Rejected, Pending)
    @GetMapping("/status/{status}")
    public ResponseEntity<List<Request>> getRequestsByStatus(@PathVariable String status) {
        List<Request> requests = requestService.getRequestsByStatus(status);
        return ResponseEntity.ok(requests);
    }

    // Manager gets all pending requests
    @GetMapping("/pending")
    public ResponseEntity<List<Request>> getPendingRequests() {
        List<Request> pendingRequests = requestService.getPendingRequests();
        return ResponseEntity.ok(pendingRequests);
    }

    // ✅ Approve / Reject a request
    @PutMapping("/review/{requestId}")
    public ResponseEntity<Request> reviewRequest(
            @PathVariable Long requestId,
            @RequestParam String status,      // Approved / Rejected
            @RequestParam Long managerId,
            @RequestParam(required = false) String remarks
    ) {
        Request updatedRequest = requestService.updateRequestStatus(requestId, status, managerId, remarks);
        return ResponseEntity.ok(updatedRequest);
    }
}
