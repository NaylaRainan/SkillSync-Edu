<template>

<div class="container mt-4">

<div class="d-flex justify-content-between align-items-center mb-3">

<h2>
Partner Requests
</h2>

<button
class="btn btn-outline-secondary"
@click="$router.back()"
>
← Back
</button>

</div>

<hr>

<div
v-if="loading"
class="text-center">

<div class="spinner-border"></div>

</div>

<RequestCard

v-for="request in requests"

:key="request.id"

:request="request"

@accept="accept"

@reject="reject"

/>

<div
v-if="!loading && requests.length==0"
class="alert alert-info">

No partner requests.

</div>

</div>

</template>