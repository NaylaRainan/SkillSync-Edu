<template>
  <div class="container mt-4">

    <button
      class="btn btn-outline-secondary mb-3"
      @click="$router.push('/dashboard')">

      ← Back to Dashboard

    </button>

    <div class="card shadow">

      <div class="card-header">
        <h3>🎯 Learning Goal</h3>
      </div>

      <div class="card-body">

        <div class="mb-3">

          <label class="form-label">

            Target Skill

          </label>

          <input
            class="form-control"
            v-model="goal.skill"
            placeholder="Example: SQL"
          >

        </div>

        <div class="mb-3">

          <label class="form-label">

            Deadline

          </label>

          <input
            type="date"
            class="form-control"
            v-model="goal.deadline"
          >

        </div>

        <div class="mb-3">

          <label class="form-label">

            Priority

          </label>

          <select
              class="form-select"
              v-model="goal.priority"
          >

          <option :value="1">Low</option>
          <option :value="2">Medium</option>
          <option :value="3">High</option>

          </select>

        </div>

        <button
          class="btn btn-primary"
          @click="saveGoal">

          Save Goal

        </button>

      </div>

    </div>

  </div>
</template>

<script setup>

import { reactive } from "vue";
import Swal from "sweetalert2";
import learningGoalApi from "../api/learningGoal";

const goal = reactive({

    skill: "",

    deadline: "",

    priority: "Medium"

});

async function saveGoal(){

    try{

        await learningGoalApi.save(goal);

        Swal.fire({
            icon:"success",
            title:"Learning Goal Saved"
        });

    }catch(err){

        Swal.fire({
            icon:"error",
            title:err.response.data.message
        });

    }

}

</script>