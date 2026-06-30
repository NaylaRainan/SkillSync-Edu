<script setup>
import {ref,onMounted} from "vue";
import {useRoute,useRouter} from "vue-router";
import assessmentApi from "../api/assessment";

const route=useRoute();
const router=useRouter();

const questions=ref([]);
const answers=ref({});

onMounted(async()=>{

    const res=
    await assessmentApi.getQuestions(
        route.params.categoryId
    );

    questions.value=res.data.data;

});

const submitQuiz=async()=>{

    const payload={
        answers:Object.keys(answers.value).map(id=>({
            question_id:id,
            answer:answers.value[id]
        }))
    };

    const res=
    await assessmentApi.submit(payload);

    router.push(
        `/result/${res.data.data.id}`
    );

}
</script>

<template>

<div class="container py-4">

<h2>Assessment</h2>

<div
v-for="(q,index) in questions"
:key="q.id"
class="card mb-3">

<div class="card-body">

<h5>{{index+1}}. {{q.question}}</h5>

<label>
<input
type="radio"
:value="'A'"
v-model="answers[q.id]"
>
{{q.option_a}}
</label>

<br>

<label>
<input
type="radio"
:value="'B'"
v-model="answers[q.id]"
>
{{q.option_b}}
</label>

<br>

<label>
<input
type="radio"
:value="'C'"
v-model="answers[q.id]"
>
{{q.option_c}}
</label>

<br>

<label>
<input
type="radio"
:value="'D'"
v-model="answers[q.id]"
>
{{q.option_d}}
</label>

</div>

</div>

<button
class="btn btn-primary"
@click="submitQuiz">

Submit Assessment

</button>

</div>

</template>