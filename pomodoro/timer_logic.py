# タイマーのビジネスロジック（ユニットテスト用）
WORK_TIME = 25 * 60
BREAK_TIME = 5 * 60

class PomodoroTimer:
    def __init__(self):
        self.time_left = WORK_TIME
        self.mode = 'work'
        self.rounds_done = 0
    def tick(self):
        if self.time_left > 1:
            self.time_left -= 1
        else:
            # 残り1秒→0秒になったらmode切替
            if self.mode == 'work':
                self.rounds_done += 1
                self.mode = 'break'
                self.time_left = BREAK_TIME
            else:
                self.mode = 'work'
                self.time_left = WORK_TIME
    def reset(self):
        self.time_left = WORK_TIME
        self.mode = 'work'
