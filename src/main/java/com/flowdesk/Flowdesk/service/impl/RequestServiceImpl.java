package com.flowdesk.Flowdesk.service.impl;

import com.flowdesk.Flowdesk.entity.Request;
import com.flowdesk.Flowdesk.entity.User;
import com.flowdesk.Flowdesk.repository.RequestRepository;
import com.flowdesk.Flowdesk.repository.UserRepository;
import com.flowdesk.Flowdesk.service.RequestService;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class RequestServiceImpl implements RequestService {

    private final RequestRepository requestRepository;
    private final UserRepository userRepository;

    public RequestServiceImpl(RequestRepository requestRepository,
                              UserRepository userRepository) {
        this.requestRepository = requestRepository;
        this.userRepository = userRepository;
    }

    // ✅ CREATE REQUEST
    @Override
    public Request createRequest(Request request) {

        // Set default status
        request.setStatus("Submitted");

        // Validate user exists
        if (request.getUser() != null && request.getUser().getId() != null) {
            User user = userRepository.findById(request.getUser().getId())
                    .orElseThrow(() ->
                            new RuntimeException("User not found with ID: "
                                    + request.getUser().getId()));

            request.setUser(user);
        }

        return requestRepository.save(request);
    }

    // ✅ GET ALL
    @Override
    public List<Request> getAllRequests() {
        return requestRepository.findAll();
    }

    // ✅ GET BY ID
    @Override
    public Request getRequestById(Long id) {
        return requestRepository.findById(id).orElse(null);
    }

    // ✅ PENDING REQUESTS
    @Override
    public List<Request> getPendingRequests() {
        return getRequestsByStatus("Submitted");
    }

    // ✅ APPROVE / REJECT
    @Override
    public Request updateRequestStatus(Long requestId,
                                       String status,
                                       Long managerId,
                                       String remarks) {

        Request request = requestRepository.findById(requestId)
                .orElseThrow(() ->
                        new RuntimeException("Request not found with ID: "
                                + requestId));

        // Validate manager
        User manager = userRepository.findById(managerId)
                .orElseThrow(() ->
                        new RuntimeException("Manager not found with ID: "
                                + managerId));

        request.setReviewedBy(manager);
        request.setStatus(status);
        request.setRemarks(remarks);

        return requestRepository.save(request);
    }

    // ✅ BY USER
    @Override
    public List<Request> getRequestsByUser(User user) {
        return requestRepository.findByUser(user);
    }

    // ✅ BY STATUS
    @Override
    public List<Request> getRequestsByStatus(String status) {
        return requestRepository.findByStatus(status);
    }
}
