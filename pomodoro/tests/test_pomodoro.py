import unittest
from pomodoro import timer_logic

class TestTimerLogic(unittest.TestCase):
    def test_initial_work_time(self):
        timer = timer_logic.PomodoroTimer()
        self.assertEqual(timer.time_left, timer_logic.WORK_TIME)
        self.assertEqual(timer.mode, 'work')

    def test_tick_work(self):
        timer = timer_logic.PomodoroTimer()
        timer.tick()
        self.assertEqual(timer.time_left, timer_logic.WORK_TIME - 1)

    def test_work_to_break_transition(self):
        timer = timer_logic.PomodoroTimer()
        timer.time_left = 1
        timer.tick()
        self.assertEqual(timer.mode, 'break')
        self.assertEqual(timer.time_left, timer_logic.BREAK_TIME)
        self.assertEqual(timer.rounds_done, 1)

    def test_reset(self):
        timer = timer_logic.PomodoroTimer()
        timer.time_left = 10
        timer.mode = 'break'
        timer.reset()
        self.assertEqual(timer.time_left, timer_logic.WORK_TIME)
        self.assertEqual(timer.mode, 'work')

if __name__ == '__main__':
    unittest.main()
