<script setup>
import { ref, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import assessmentApi from "../api/assessment";

const router = useRouter();
const route = useRoute();

const result = ref({});

onMounted(async () => {

    const res = await assessmentApi.getResult(
        route.params.id
    );

    result.value = res.data.data;

});

const findPartner = () => {
    router.push("/recommendation?skill=" + result.value.skill_id);
};
</script>

<template>

<div class="container py-5">

<div class="card shadow">

<div class="card-body">

<h1 class="text-center mb-4">
Assessment Result
</h1>

<hr>

<div class="text-center">

<h1 class="display-3 text-primary">

{{ result.score }}%

</h1>

<h3
class="mb-4"
style="text-transform:capitalize"
>

{{ result.level }}

</h3>

<div class="progress mb-4">

<div
class="progress-bar progress-bar-striped progress-bar-animated"
role="progressbar"
:style="{width:result.score+'%'}"
>

{{ result.score }}%

</div>

</div>

<table class="table table-bordered">

<tbody>

<tr>

<th width="35%">
Skill
</th>

<td>

{{ result.skill?.name }}

</td>

</tr>

<tr>

<th>

Correct Answer

</th>

<td>

{{ result.correct_answer }}

/
{{ result.total_question }}

</td>

</tr>

<tr>

<th>

Level

</th>

<td style="text-transform:capitalize">

{{ result.level }}

</td>

</tr>

</tbody>

</table>

<div
class="alert mt-4"
:class="{
'alert-danger':result.level=='beginner',
'alert-warning':result.level=='basic',
'alert-info':result.level=='intermediate',
'alert-primary':result.level=='advanced',
'alert-success':result.level=='expert'
}"
>

<strong>Recommendation</strong>

<p
v-if="result.level=='beginner'"
>

You are still at the Beginner level. Continue practicing the fundamentals before moving on to more advanced topics.

</p>

<p
v-else-if="result.level=='basic'"
>

You understand the basic concepts. Keep practicing through exercises and small projects.

</p>

<p
v-else-if="result.level=='intermediate'"
>

Great! You already have a solid understanding. Try collaborating with other learners to improve further.

</p>

<p
v-else-if="result.level=='advanced'"
>

Excellent! You are ready to work on more complex problems and mentor other learners.

</p>

<p
v-else>

Outstanding! Your skills are at the Expert level. You are highly recommended as a study partner.

</p>

</div>

<button
class="btn btn-success btn-lg mt-3"
@click="findPartner"
>

Find Study Partner

</button>

</div>

</div>

</div>

</div>

</template>