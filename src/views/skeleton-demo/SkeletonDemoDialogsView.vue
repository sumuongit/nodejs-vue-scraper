<script setup lang="ts">
import AeslDialog from '@/components/dialogs/AeslDialog.vue'
import AeslConfirmationDialog from '@/components/dialogs/AeslConfirmationDialog.vue'
import AeslFormDialog from '@/components/dialogs/AeslFormDialog.vue'
</script>
<template>
  <v-container>
    <v-row align="center" justify="center">
      <v-col>
        <aesl-dialog title="AESL Dialog tiny" size="tiny">
          <template #activator="{ props }">
            <v-btn v-bind="props" block>AESL Dialog Tiny</v-btn>
          </template>
          <template #header-controls>
            <v-btn color="secondary" variant="tonal">Edit</v-btn>
          </template>
          Do you want to delete this user?
          <template #footer-controls="{ closeDialog }">
            <v-row align="center" justify="center">
              <v-col :cols="6">
                <v-btn @click.stop="closeDialog" variant="tonal" color="secondary" class="w-100">Cancel</v-btn>
              </v-col>
              <v-col :cols="6">
                <v-btn class="w-100">Delete</v-btn>
              </v-col>
            </v-row>
          </template>
        </aesl-dialog>
      </v-col>
      <v-col>
        <aesl-dialog title="AESL Dialog Small" size="sm" :show-footer="false">
          <template #activator="{ props }">
            <v-btn v-bind="props" block>AESL Dialog Small</v-btn>
          </template>
          Dialog without footer
        </aesl-dialog>
      </v-col>
      <v-col>
        <aesl-dialog title="AESL Dialog Medium" size="md" :disable-close="true">
          <template #activator="{ props }">
            <v-btn v-bind="props" block>AESL Dialog Medium</v-btn>
          </template>
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Beatae alias ipsa repellat quis
          recusandae ut iste commodi officiis harum consectetur facilis dicta saepe quos accusantium
          doloribus, nam exercitationem blanditiis tempore? Lorem ipsum dolor sit amet consectetur
          adipisicing elit. Quasi necessitatibus voluptatibus quod repudiandae, repellat sit
          cupiditate fugit officiis? Possimus dolor voluptatum, ipsum aut voluptate illum
          reprehenderit quas officiis ipsa laborum.
          <template #footer-controls="{ closeDialog }">
            <v-row align="center" justify="center">
              <v-col :cols="6">
                <v-btn class="w-100" @click.stop="closeDialog" variant="outlined" color="secondary">Close</v-btn>
              </v-col>
              <v-col :cols="6">
                <v-btn class="w-100" color="success">Confirm</v-btn>
              </v-col>
            </v-row>
          </template>
        </aesl-dialog>
      </v-col>
      <v-col>
        <aesl-dialog title="AESL Dialog Large" size="lg">
          <template #activator="{ props }">
            <v-btn v-bind="props" block>AESL Dialog Large</v-btn>
          </template>
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Beatae alias ipsa repellat quis
          recusandae ut iste commodi officiis harum consectetur facilis dicta saepe quos accusantium
          doloribus, nam exercitationem blanditiis tempore? Lorem ipsum dolor sit amet consectetur
          adipisicing elit. Quasi necessitatibus voluptatibus quod repudiandae, repellat sit
          cupiditate fugit officiis? Possimus dolor voluptatum, ipsum aut voluptate illum
          reprehenderit quas officiis ipsa laborum. Lorem, ipsum dolor sit amet consectetur
          adipisicing elit. Beatae alias ipsa repellat quis recusandae ut iste commodi officiis
          harum consectetur facilis dicta saepe quos accusantium doloribus, nam exercitationem
          blanditiis tempore? Lorem ipsum dolor sit amet consectetur adipisicing elit. Quasi
          necessitatibus voluptatibus quod repudiandae, repellat sit cupiditate fugit officiis?
          Possimus dolor voluptatum, ipsum aut voluptate illum reprehenderit quas officiis ipsa
          laborum. Lorem, ipsum dolor sit amet consectetur adipisicing elit. Beatae alias ipsa
          repellat quis recusandae ut iste commodi officiis harum consectetur facilis dicta saepe
          quos accusantium doloribus, nam exercitationem blanditiis tempore? Lorem ipsum dolor sit
          amet consectetur adipisicing elit. Quasi necessitatibus voluptatibus quod repudiandae,
          repellat sit cupiditate fugit officiis? Possimus dolor voluptatum, ipsum aut voluptate
          illum reprehenderit quas officiis ipsa laborum. Lorem, ipsum dolor sit amet consectetur
          adipisicing elit. Beatae alias ipsa repellat quis recusandae ut iste commodi officiis
          harum consectetur facilis dicta saepe quos accusantium doloribus, nam exercitationem
          blanditiis tempore? Lorem ipsum dolor sit amet consectetur adipisicing elit. Quasi
          necessitatibus voluptatibus quod repudiandae, repellat sit cupiditate fugit officiis?
          Possimus dolor voluptatum, ipsum aut voluptate illum reprehenderit quas officiis ipsa
          laborum. Lorem, ipsum dolor sit amet consectetur adipisicing elit. Beatae alias ipsa
          repellat quis recusandae ut iste commodi officiis harum consectetur facilis dicta saepe
          quos accusantium doloribus, nam exercitationem blanditiis tempore? Lorem ipsum dolor sit
          amet consectetur adipisicing elit. Quasi necessitatibus voluptatibus quod repudiandae,
          repellat sit cupiditate fugit officiis? Possimus dolor voluptatum, ipsum aut voluptate
          illum reprehenderit quas officiis ipsa laborum. Lorem, ipsum dolor sit amet consectetur
          adipisicing elit. Beatae alias ipsa repellat quis recusandae ut iste commodi officiis
          harum consectetur facilis dicta saepe quos accusantium doloribus, nam exercitationem
          blanditiis tempore? Lorem ipsum dolor sit amet consectetur adipisicing elit. Quasi
          necessitatibus voluptatibus quod repudiandae, repellat sit cupiditate fugit officiis?
          Possimus dolor voluptatum, ipsum aut voluptate illum reprehenderit quas officiis ipsa
          laborum. Lorem, ipsum dolor sit amet consectetur adipisicing elit. Beatae alias ipsa
          repellat quis recusandae ut iste commodi officiis harum consectetur facilis dicta saepe
          quos accusantium doloribus, nam exercitationem blanditiis tempore? Lorem ipsum dolor sit
          amet consectetur adipisicing elit. Quasi necessitatibus voluptatibus quod repudiandae,
          repellat sit cupiditate fugit officiis? Possimus dolor voluptatum, ipsum aut voluptate
          illum reprehenderit quas officiis ipsa laborum. Lorem, ipsum dolor sit amet consectetur
          adipisicing elit. Beatae alias ipsa repellat quis recusandae ut iste commodi officiis
          harum consectetur facilis dicta saepe quos accusantium doloribus, nam exercitationem
          blanditiis tempore? Lorem ipsum dolor sit amet consectetur adipisicing elit. Quasi
          necessitatibus voluptatibus quod repudiandae, repellat sit cupiditate fugit officiis?
          Possimus dolor voluptatum, ipsum aut voluptate illum reprehenderit quas officiis ipsa
          laborum. Lorem, ipsum dolor sit amet consectetur adipisicing elit. Beatae alias ipsa
          repellat quis recusandae ut iste commodi officiis harum consectetur facilis dicta saepe
          quos accusantium doloribus, nam exercitationem blanditiis tempore? Lorem ipsum dolor sit
          amet consectetur adipisicing elit. Quasi necessitatibus voluptatibus quod repudiandae,
          repellat sit cupiditate fugit officiis? Possimus dolor voluptatum, ipsum aut voluptate
          illum reprehenderit quas officiis ipsa laborum. Lorem, ipsum dolor sit amet consectetur
          adipisicing elit. Beatae alias ipsa repellat quis recusandae ut iste commodi officiis
          harum consectetur facilis dicta saepe quos accusantium doloribus, nam exercitationem
          blanditiis tempore? Lorem ipsum dolor sit amet consectetur adipisicing elit. Quasi
          necessitatibus voluptatibus quod repudiandae, repellat sit cupiditate fugit officiis?
          Possimus dolor voluptatum, ipsum aut voluptate illum reprehenderit quas officiis ipsa
          laborum.
          <template #footer-controls="{ closeDialog }">
            <v-row align="center" justify="center">
              <v-col :cols="6">
                <v-btn class="w-100" @click.stop="closeDialog" variant="tonal" color="secondary">Close</v-btn>
              </v-col>
              <v-col :cols="6">
                <v-btn class="w-100" color="warning">Got It!</v-btn>
              </v-col>
            </v-row>
          </template>
        </aesl-dialog>
      </v-col>
    </v-row>
    <v-row align="center" justify="center">
      <v-col>
        <aesl-confirmation-dialog title="Aesl Confirmation Dialog"
          confirmation-message="This is a confirmation message">
          <template #activator="{ props }">
            <v-btn v-bind="props" block>AESL Confirmation Dialog</v-btn>
          </template>
        </aesl-confirmation-dialog>
      </v-col>
      <v-col>
        <aesl-form-dialog title="AESL Form Dialog">
          <template #activator="{ props }">
            <v-btn v-bind="props" block>AESL Form Dialog</v-btn>
          </template>
          <template #field-1-1>
            <v-text-field label="AESL Demo Input" />
          </template>
        </aesl-form-dialog>
      </v-col>
    </v-row>
  </v-container>
</template>
