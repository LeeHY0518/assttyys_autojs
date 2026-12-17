<template>
  <div>
    <van-popup
      class="configModal"
      v-model:show="dialogShow"
      position="bottom"
      style="height: 80%; background: #f4f5f7; overflow: hidden"
    >
      <van-nav-bar :title="mode === 'backup' ? '重置前备份方案' : '从备份恢复'" />
      <div style="height: calc(100% - 92px); overflow: auto; padding-bottom: 52px">
        <!-- 备份模式：勾选方案与定时任务配置 -->
        <div v-if="mode === 'backup'">
          <div class="section-title">普通方案（点击勾选）</div>
          <div v-for="(item, index) of schemes" :key="'s' + index">
            <div
              :class="'item' + (item.export ? ' export' : '')"
              style="margin: 5px 10px"
              @click="item.export = !item.export"
            >
              <span
                v-if="item.groupNames && item.groupNames.length"
                class="group-name"
              >[{{ item.groupNames.join('/') }}]</span>
              <span>{{ item.schemeName }}</span>
            </div>
          </div>
          <div class="section-title">定时任务配置（点击勾选）</div>
          <div v-if="scheduleConfigNames.length === 0" class="empty-tip">暂无定时任务配置</div>
          <div v-for="(name, index) of scheduleConfigNames" :key="'c' + index">
            <div
              :class="'item' + (checkedScheduleNames.includes(name) ? ' export' : '')"
              style="margin: 5px 10px"
              @click="toggleSchedule(name)"
            >
              <span>{{ name }}</span>
            </div>
          </div>
        </div>

        <!-- 恢复模式：选择备份文件 -->
        <div v-else>
          <div class="section-title">选择备份文件</div>
          <div v-if="backupList.length === 0" class="empty-tip">暂无本地备份</div>
          <div v-for="(item, index) of backupList" :key="'b' + index">
            <div
              :class="'item' + (selectedBackup === item.fileName ? ' export' : '')"
              style="margin: 5px 10px"
              @click="selectedBackup = item.fileName"
            >
              <span>{{ item.time || item.fileName }}</span>
            </div>
          </div>
        </div>
      </div>
      <div style="display: block; position: absolute; bottom: 0; width: 100%">
        <van-row>
          <van-col span="12">
            <div style="margin: 5px 5px 5px 10px; border-radius: 5px; overflow: hidden; box-shadow: 1px 1px 1px #eaeaea">
              <van-button type="warning" block @click="cancel">取消</van-button>
            </div>
          </van-col>
          <van-col span="12">
            <div style="margin: 5px 10px 5px 5px; border-radius: 5px; overflow: hidden; box-shadow: 1px 1px 1px #eaeaea">
              <van-button type="primary" block @click="doConfirm">
                <i class="iconfont iconfont-baocun"></i> {{ mode === 'backup' ? '保存备份' : '恢复' }}
              </van-button>
            </div>
          </van-col>
        </van-row>
      </div>
    </van-popup>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue';

const props = defineProps({
  show: Boolean,
  mode: { type: String, default: 'backup' }, // backup | restore
});
const emit = defineEmits(['update:show', 'backupDone', 'restored']);

const dialogShow = computed({
  get() {
    return props.show;
  },
  set(val) {
    emit('update:show', val);
  }
});

const schemes = ref([]);
const scheduleConfigNames = ref([]);
const checkedScheduleNames = ref([]); // 备份时默认全选定时任务配置
const backupList = ref([]);
const selectedBackup = ref('');

function loadData() {
  if (props.mode === 'backup') {
    AutoWeb.autoPromise('getBackupData').then(data => {
      schemes.value = (data.schemes || []).map(s => ({ ...s, export: false }));
      scheduleConfigNames.value = data.scheduleConfigNames || [];
      checkedScheduleNames.value = [...scheduleConfigNames.value];
    });
  } else {
    AutoWeb.autoPromise('getBackupList').then(list => {
      backupList.value = list || [];
      selectedBackup.value = backupList.value.length ? backupList.value[0].fileName : '';
    });
  }
}

watch(() => props.show, (val) => {
  if (val) loadData();
});

function toggleSchedule(name) {
  const idx = checkedScheduleNames.value.indexOf(name);
  if (idx === -1) {
    checkedScheduleNames.value.push(name);
  } else {
    checkedScheduleNames.value.splice(idx, 1);
  }
}

async function doConfirm() {
  if (props.mode === 'backup') {
    const schemeNames = schemes.value.filter(s => s.export).map(s => s.schemeName);
    const ret = await AutoWeb.autoPromise('saveBackup', {
      schemeNames,
      scheduleConfigNames: checkedScheduleNames.value,
    });
    if (ret && ret.error === 0) {
      dialogShow.value = false;
      emit('backupDone', ret);
    } else {
      await AutoWeb.autoPromise('toast', '备份失败：' + ((ret && ret.message) || '未知错误'));
    }
  } else {
    if (!selectedBackup.value) {
      await AutoWeb.autoPromise('toast', '请选择要恢复的备份');
      return;
    }
    const ret = await AutoWeb.autoPromise('restoreBackup', selectedBackup.value);
    if (ret && ret.error === 0) {
      dialogShow.value = false;
      await AutoWeb.autoPromise('toast', '恢复成功，请重启脚本以加载定时任务');
      emit('restored');
    } else {
      await AutoWeb.autoPromise('toast', '恢复失败：' + ((ret && ret.message) || '未知错误'));
    }
  }
}

function cancel() {
  dialogShow.value = false;
}
</script>

<style scoped>
.section-title {
  padding: 10px 16px 4px 16px;
  font-size: 13px;
  color: #666;
}
.empty-tip {
  padding: 16px;
  text-align: center;
  color: #999;
  font-size: 13px;
}
.item {
  position: relative;
  min-height: 44px;
  line-height: 44px;
  padding: 0 16px;
  border-radius: 5px;
  background-color: #fff;
  font-size: 14px;
  overflow: hidden;
}
.group-name {
  color: #999;
  font-size: 12px;
  margin-right: 6px;
}
.export {
  color: #fff;
  background-color: #0066cc;
}
</style>
