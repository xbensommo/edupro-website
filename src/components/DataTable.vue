<template>
  <div class="min-h-screen bg-[var(--color-background)] pt-12 pb-24 px-4 md:px-8 relative animate-[fadeIn_0.5s_ease-out]">
    <div class="max-w-7xl mx-auto">
      
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 px-4">
        <div>
          <h2 class="font-serif text-4xl text-[var(--color-primary)] italic">{{ title }}</h2>
          <p class="text-sm text-[var(--color-text-light)] font-medium mt-2 flex items-center gap-2">
            <span class="w-1.5 h-1.5 rounded-full bg-[var(--color-secondary)]"></span>
            Managing clinical records for {{ collectionName }}
          </p>
        </div>

        <div class="glass-card !p-1.5 !rounded-full flex overflow-x-auto scrollbar-hide gap-1 border border-[var(--color-neutral-dark)]/30">
          <button
            v-for="filter in filters"
            :key="filter"
            @click="setFilter(filter)"
            :class="
              activeFilter === filter
                ? 'bg-[var(--color-primary)] text-white shadow-lg'
                : 'text-[var(--color-warm-grey)] hover:text-[var(--color-primary)] hover:bg-white/50'
            "
            class="px-6 py-2 text-xs font-black tracking-widest uppercase rounded-full transition-all whitespace-nowrap"
          >
            {{ filter }}
          </button>
        </div>
      </div>

      <div class="glass-panel overflow-hidden border border-white shadow-2xl rounded-[2.5rem]">
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="bg-[var(--color-primary)]/5 border-b border-[var(--color-neutral-dark)]/50">
                <th class="px-8 py-5 w-10">
                  <div class="flex items-center">
                    <input
                      type="checkbox"
                      :checked="isAllSelected"
                      :indeterminate.prop="isIndeterminate"
                      @change="toggleSelectAll"
                      class="form-checkbox border-[var(--color-neutral-dark)] text-[var(--color-secondary)] focus:ring-[var(--color-secondary)] rounded-md h-5 w-5 transition-all cursor-pointer"
                    />
                  </div>
                </th>
                <th
                  v-for="col in columns"
                  :key="col.key"
                  class="px-6 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-[var(--color-warm-grey)]"
                >
                  {{ col.label }}
                </th>
                <th class="px-8 py-5 text-right text-[10px] font-black uppercase tracking-[0.2em] text-[var(--color-warm-grey)]">
                  Action
                </th>
              </tr>
            </thead>

            <tbody class="divide-y divide-[var(--color-neutral-dark)]/30">
              <tr v-if="loading" v-for="i in 5" :key="`skeleton-${i}`" class="animate-pulse">
                <td :colspan="columns.length + 2" class="px-8 py-10">
                  <div class="h-4 bg-[var(--color-neutral-dark)]/20 rounded-full w-3/4"></div>
                </td>
              </tr>

              <tr
                v-else
                v-for="item in filteredItems"
                :key="item.id"
                :class="selectedIds.has(item.id) ? 'bg-[var(--color-secondary)]/5' : 'hover:bg-white/40'"
                class="transition-all group"
              >
                <td class="px-8 py-5">
                  <input
                    type="checkbox"
                    v-model="selectedArray"
                    :value="item.id"
                    class="form-checkbox border-[var(--color-neutral-dark)] text-[var(--color-secondary)] focus:ring-[var(--color-secondary)] rounded-md h-5 w-5 cursor-pointer"
                  />
                </td>

                <td v-for="col in columns" :key="col.key" class="px-6 py-5">
                  <slot :name="`cell-${col.key}`" :item="item" :col="col">
                    <div v-if="col.type === 'identity'" class="flex items-center space-x-4">
                      <div class="h-12 w-12 rounded-2xl overflow-hidden flex-shrink-0 border-2 border-white shadow-sm bg-[var(--color-background)]">
                        <img v-if="item[col.imgKey]" :src="Array.isArray(item[col.imgKey]) ? item[col.imgKey][0] : item[col.imgKey]" class="h-full w-full object-cover" />
                        <div v-else class="h-full w-full flex items-center justify-center text-[var(--color-warm-grey)]/40">
                          <i class="fas fa-user text-xl"></i>
                        </div>
                      </div>
                      <div class="flex flex-col">
                        <span class="font-serif text-lg text-[var(--color-primary)] font-bold truncate max-w-[200px] leading-tight">{{ item[col.key] }}</span>
                        <span v-if="col.subKey" class="text-[10px] uppercase font-bold tracking-tighter text-[var(--color-warm-grey)] mt-0.5">{{ item[col.subKey] }}</span>
                      </div>
                    </div>

                    <span
                      v-else-if="col.type === 'badge'"
                      :class="statusStyles(item[col.key])"
                      class="px-3 py-1 text-[10px] font-black uppercase tracking-widest rounded-full border border-current"
                    >
                      {{ item[col.key] }}
                    </span>

                    <div v-else-if="col.type === 'date'" class="flex flex-col">
                      <span class="text-sm font-medium text-[var(--color-text)]">{{ formatDate(item[col.key]) }}</span>
                    </div>

                    <div v-else-if="col.type === 'longText'" class="max-w-xs">
                      <p class="text-sm text-[var(--color-text-light)] leading-relaxed italic" :class="{ 'line-clamp-2': !expandedRows.has(item.id) }">
                        "{{ item[col.key] }}"
                      </p>
                      <button
                        v-if="item[col.key]?.length > 60"
                        @click="toggleRow(item.id)"
                        class="text-[10px] font-black uppercase tracking-widest text-[var(--color-secondary)] mt-2 hover:underline"
                      >
                        {{ expandedRows.has(item.id) ? "Minimize" : "Read Full Note" }}
                      </button>
                    </div>

                    <span v-else class="text-sm font-medium text-[var(--color-text)]">{{ item[col.key] || "—" }}</span>
                  </slot>
                </td>

                <td class="px-8 py-5 text-right">
                  <router-link
                    :to="`${baseRoute}/${item.id}/${item._shard_source}`"
                    class="btn-ghost !py-2 !px-4 !text-[10px] !font-black uppercase tracking-widest border border-[var(--color-neutral-dark)] group-hover:border-[var(--color-secondary)] group-hover:text-[var(--color-secondary)] transition-all inline-flex items-center gap-2"
                  >
                    Review
                    <i class="fas fa-chevron-right text-[8px]"></i>
                  </router-link>
                </td>
              </tr>
            </tbody>
          </table>

          <div v-if="hasMore" class="p-10 border-t border-[var(--color-neutral-dark)]/30 text-center">
            <button @click="loadNextPage" :disabled="loading" class="btn-primary !py-3 !px-10 shadow-xl">
              {{ loading ? 'Synchronizing...' : 'Load More Clinical Records' }}
            </button>
          </div>
        </div>

        <div v-if="!loading && filteredItems.length === 0" class="p-32 text-center">
          <div class="inline-flex items-center justify-center h-24 w-24 rounded-[2rem] bg-[var(--color-background)] mb-8 text-[var(--color-warm-grey)]/30 border border-white shadow-inner">
            <i class="fas fa-folder-open text-3xl"></i>
          </div>
          <p class="font-serif text-3xl text-[var(--color-primary)] italic">Archives are empty</p>
          <p class="text-[var(--color-text-light)] text-sm mt-3 font-medium">Refine your filters to locate specific records.</p>
        </div>
      </div>
    </div>

    <transition name="slide-up">
      <div
        v-if="selectedIds.size > 0"
        class="fixed bottom-10 left-1/2 -translate-x-1/2 glass-panel !bg-[var(--color-primary)]/90 backdrop-blur-xl text-white px-10 py-5 shadow-[0_20px_50px_rgba(0,0,0,0.3)] flex items-center gap-12 z-50 rounded-[3rem] border border-white/20"
      >
        <div class="flex items-center gap-6 border-r border-white/10 pr-10">
          <div class="w-12 h-12 rounded-full bg-[var(--color-secondary)] flex items-center justify-center font-serif text-xl font-bold">
            {{ selectedIds.size }}
          </div>
          <div class="flex flex-col">
            <span class="text-[10px] uppercase font-black tracking-[0.2em] opacity-60">Records Selected</span>
            <span class="text-sm font-serif italic">Clinical Batch Processing</span>
          </div>
        </div>

        <div class="flex items-center gap-4">
          <button
            v-for="(act, dx) in visibleActions"
            :key="dx"
            @click="handleBulkUpdate(act)"
            :disabled="isProcessing"
            class="px-8 py-3 text-[10px] font-black uppercase tracking-widest rounded-full hover:scale-105 active:scale-95 transition-all flex items-center border border-white/20 hover:bg-white hover:text-[var(--color-primary)]"
          >
            <span v-if="isProcessing && currentAction === act.key" class="mr-2 animate-spin">⟳</span>
            {{ act.action }}
          </button>

          <button @click="selectedArray = []" class="text-[10px] font-black uppercase tracking-widest opacity-60 hover:opacity-100 px-4 transition-all">
            Clear
          </button>
        </div>
      </div>
    </transition>
  </div>
</template>
<script setup>
import { ref, computed, onMounted, watch } from "vue";
import { useAppStore } from "@/stores/appStore";

// [NOTE: Props and core logic remain identical to your original code. I am only updating visual helper functions]
const props = defineProps({
  title: String,
  collectionName: String,
  baseRoute: String,
  filters: {
    type: Array,
    default: () => ["all", "pending", "accepted", "denied", "active", "suspended"],
  },
  filterOptions: {
    required: true,
    type: Object,
    default: () => {},
  },
  columns: { type: Array, required: true },
  statusActions: {
    required: true,
    type: Array,
    default: () => [
      {
        action: "Approve",
        key: "accepted",
        intent: "success",
        scopes: ["all", "pending", "suspended"],
      },
      { action: "Reject", key: "denied", intent: "danger", scopes: ["all", "pending"] },
      {
        action: "Suspend",
        key: "suspended",
        intent: "warning",
        scopes: ["all", "active", "accepted"],
      },
      {
        action: "Activate",
        key: "active",
        intent: "primary",
        scopes: ["all", "suspended", "denied"],
      },
    ],
  },
});

const store = useAppStore();
const activeFilter = ref("all");
const loading = ref(true);
const isProcessing = ref(false);
const currentAction = ref(null);
const selectedArray = ref([]);

const items = computed(() => store[props.collectionName]?.items || []);

const filteredItems = computed(() => {
  if (activeFilter.value === "all") return items.value;
  return items.value.filter(
    (item) => item.status?.toLowerCase() === activeFilter.value.toLowerCase()
  );
});

const setFilter = (filter) => {
  activeFilter.value = filter;
  selectedArray.value = [];
};

const visibleActions = computed(() => {
  return props.statusActions.filter((act) => {
    return !act.scopes || act.scopes.includes(activeFilter.value);
  });
});

// UPDATED: Softer button colors for the floating action bar
const getActionColor = (intent) => {
  const map = {
    success: "bg-emerald-500 text-white",
    danger: "bg-rose-500 text-white",
    warning: "bg-amber-500 text-white",
    primary: "bg-[var(--color-accent)] text-white",
    neutral: "bg-gray-600 text-white",
  };
  return map[intent] || map.neutral;
};

const { collectionName } = props;
const actionName = `${collectionName}Actions`;

const selectedIds = computed(() => new Set(selectedArray.value));

const isAllSelected = computed(() => {
  return (
    filteredItems.value.length > 0 &&
    selectedArray.value.length === filteredItems.value.length
  );
});

const isIndeterminate = computed(() => {
  return (
    selectedArray.value.length > 0 &&
    selectedArray.value.length < filteredItems.value.length
  );
});

const toggleSelectAll = (e) => {
  selectedArray.value = e.target.checked
    ? filteredItems.value.map((item) => item.id)
    : [];
};

onMounted(async () => {
  if (store[collectionName]?.items?.length == 0) {
    await loadData();
  }
  loading.value = false;
});

const loadData = async () => {
  console.log(props.filterOptions);
  loading.value = true;
  if (store[actionName]) {
    await store[actionName].fetchByFilters(props.filterOptions);
  }
  loading.value = false;
};

const handleBulkUpdate = async (actionObj) => {
  const count = selectedArray.value.length;
  if (!window.confirm(`${actionObj.action} ${count} selected records?`)) return;

  try {
    isProcessing.value = true;
    currentAction.value = actionObj.key;

    const itemsToUpdate = filteredItems.value
      .filter((item) => selectedIds.value.has(item.id))
      .map((item) => ({ id: item.id, shard: item._shard_source }));

    if (store[actionName]?.bulkUpdateStatus) {
      await store[actionName].bulkUpdateStatus(itemsToUpdate, actionObj.key);
      selectedArray.value = [];
    }
  } catch (err) {
    console.error("Bulk action failed:", err);
  } finally {
    isProcessing.value = false;
    currentAction.value = null;
  }
};

// UPDATED: Clinical pastel colors for status badges
const statusStyles = (status) => {
  const s = status?.toLowerCase();
  const styles = {
    pending: "bg-amber-50 text-amber-700 border border-amber-200",
    active: "bg-emerald-50 text-emerald-700 border border-emerald-200",
    accepted: "bg-emerald-50 text-emerald-700 border border-emerald-200",
    verified: "bg-blue-50 text-blue-700 border border-blue-200",
    denied: "bg-rose-50 text-rose-700 border border-rose-200",
    suspended: "bg-gray-100 text-gray-600 border border-gray-200",
  };
  return styles[s] || "bg-gray-50 text-gray-600 border border-gray-200";
};

const hasMore = computed(() => store[collectionName]?.hasMore);

const loadNextPage = async () => {
  loading.value = true;
  if (store[actionName]?.fetchNextPage) {
    await store[actionName].fetchNextPage(props.filterOptions);
  }
  loading.value = false;
};

const expandedRows = ref(new Set());
const toggleRow = (id) => {
  expandedRows.value.has(id) ? expandedRows.value.delete(id) : expandedRows.value.add(id);
};

const formatDate = (val) => {
  if (!val) return "—";
  const date = val && typeof val.toDate === "function" ? val.toDate() : new Date(val);
  if (isNaN(date.getTime())) return "Invalid Date";
  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};
</script>

<style scoped>
.slide-up-enter-active,
.slide-up-leave-active {
  transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);
}
.slide-up-enter-from,
.slide-up-leave-to {
  transform: translate(-50%, 150%);
  opacity: 0;
}

/* Hide scrollbar for filter tabs */
.scrollbar-hide::-webkit-scrollbar {
  display: none;
}
.scrollbar-hide {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>
