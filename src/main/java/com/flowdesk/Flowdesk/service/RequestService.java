package com.flowdesk.Flowdesk.service;

import com.flowdesk.Flowdesk.entity.Request;
import com.flowdesk.Flowdesk.entity.User;

import java.util.List;

public interface RequestService {

    // Employee creates a request
    Request createRequest(Request request);

    // View all requests (Admin / Manager)
    List<Request> getAllRequests();

    // View single request
    Request getRequestById(Long id);

    // Manager gets all pending requests
    List<Request> getPendingRequests();

    // Manager approves / rejects request
    Request updateRequestStatus(Long requestId,
                                String status,
                                Long managerId,
                                String remarks);

    // View requests by employee
    List<Request> getRequestsByUser(User user);

    // View requests by status (Approved, Rejected, Pending)
    List<Request> getRequestsByStatus(String status);
}
