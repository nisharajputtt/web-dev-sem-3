
# Assignment 4: Railway Ticket Booking GraphQL API

## Objective
To demonstrate railway ticket booking operations using GraphQL-style queries and mutations.

## Schema Types
- Train
- Passenger
- Booking

## Seat Class Enum
- SLEEPER
- AC_3
- AC_2

## Queries
- searchTrains(source, destination)
- bookingByPNR(pnr)

## Mutations
- bookTicket(input)
- cancelTicket(pnr)

## Features
- Search trains by route.
- Book railway tickets.
- Generate PNR numbers.
- Validate seat availability.
- View booking details.
- Cancel tickets.
- Restore seats after cancellation.

## How to Run
Open index.html in a web browser.

## Note
This is a front-end simulation, not an actual Express and GraphQL API.
